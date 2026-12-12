import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { z } from "zod";

/* ============================================================
   CONSTANTS
   ============================================================ */

const MAX_REQUEST_SIZE = 10_000; // 10 KB
const SMTP_TIMEOUT = 10_000; // 10 s

/* ============================================================
   ZOD SCHEMA — preserved from original
   ============================================================ */

const contactSchema = z.object({
  website: z.string().max(0).optional(), // honeypot
  fullName: z.string().min(2, "Full name is required.").max(100),
  organisation: z.string().max(150).optional(),
  email: z.string().email("Valid email is required."),
  phone: z.string().max(40).optional(),
  serviceInterest: z.string().max(120).optional(),
  budget: z.string().max(120).optional(),
  message: z.string().min(10, "Message is too short.").max(3000),
});

/* ============================================================
   RATE LIMITER — in-memory, process-local
   
   DEPLOYMENT NOTES:
   1. Nginx Reverse Proxy Configuration:
      Nginx MUST overwrite/sanitize client IP headers to prevent
      header spoofing. In your Nginx config, set:
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;

   2. PM2 Cluster Mode Behavior:
      This limiter is process-local. Under PM2 cluster mode with N
      workers, each worker maintains its own map. The practical
      effective threshold is 5 × N requests per 15-minute window.
      This provides effective basic anti-spam protection without
      requiring external Redis infrastructure.
   ============================================================ */

const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000; // 15 min
const RATE_LIMIT_MAX_REQUESTS = 5;

interface RateLimitEntry {
  count: number;
  resetAt: number;
}

const rateLimitMap = new Map<string, RateLimitEntry>();

// Periodic cleanup to prevent unbounded memory growth
// Runs every 5 minutes
const CLEANUP_INTERVAL_MS = 5 * 60 * 1000;

let cleanupTimer: ReturnType<typeof setInterval> | null = null;

function ensureCleanupTimer() {
  if (cleanupTimer !== null) return;
  cleanupTimer = setInterval(() => {
    const now = Date.now();
    for (const [key, entry] of rateLimitMap) {
      if (now >= entry.resetAt) {
        rateLimitMap.delete(key);
      }
    }
    // If map is empty, stop the timer to avoid holding the process
    if (rateLimitMap.size === 0 && cleanupTimer !== null) {
      clearInterval(cleanupTimer);
      cleanupTimer = null;
    }
  }, CLEANUP_INTERVAL_MS);

  // Allow Node.js to exit even if the timer is running
  if (cleanupTimer && typeof cleanupTimer === "object" && "unref" in cleanupTimer) {
    cleanupTimer.unref();
  }
}

/**
 * Extract a proxy-sanitized client IP address.
 * Prefers X-Real-IP (overwritten by Nginx to $remote_addr) before X-Forwarded-For.
 */
function getClientIp(request: Request): string {
  const realIp = request.headers.get("x-real-ip");
  if (realIp && realIp.length > 0 && realIp.length < 46) return realIp.trim();

  const xff = request.headers.get("x-forwarded-for");
  if (xff) {
    // Take only the first (leftmost) IP — original client address added by proxy
    const first = xff.split(",")[0]?.trim();
    if (first && first.length > 0 && first.length < 46) return first;
  }

  return "unknown";
}

function checkRateLimit(ip: string): { allowed: boolean; retryAfterSeconds: number } {
  const now = Date.now();
  const entry = rateLimitMap.get(ip);

  if (!entry || now >= entry.resetAt) {
    // First request or window expired — start fresh
    rateLimitMap.set(ip, {
      count: 1,
      resetAt: now + RATE_LIMIT_WINDOW_MS,
    });
    ensureCleanupTimer();
    return { allowed: true, retryAfterSeconds: 0 };
  }

  if (entry.count < RATE_LIMIT_MAX_REQUESTS) {
    entry.count += 1;
    return { allowed: true, retryAfterSeconds: 0 };
  }

  // Rate limit exceeded
  const retryAfterSeconds = Math.ceil((entry.resetAt - now) / 1000);
  return { allowed: false, retryAfterSeconds };
}

/* ============================================================
   SMTP TRANSPORTER — singleton, cached at module level
   
   Server-only: this module is only loaded by the API route
   handler. SMTP credentials remain in environment variables
   and are never exposed to the client bundle.
   ============================================================ */

let cachedTransporter: nodemailer.Transporter | null = null;

function getTransporter(): nodemailer.Transporter {
  if (cachedTransporter) return cachedTransporter;

  cachedTransporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 587),
    secure: process.env.SMTP_SECURE === "true",

    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },

    connectionTimeout: SMTP_TIMEOUT,
    greetingTimeout: SMTP_TIMEOUT,
    socketTimeout: SMTP_TIMEOUT,
  });

  return cachedTransporter;
}

/* ============================================================
   ROUTE HANDLER
   ============================================================ */

export async function POST(request: Request) {
  try {
    /* --------------------------------------------------------
       RATE LIMITING
       -------------------------------------------------------- */

    const clientIp = getClientIp(request);
    const { allowed, retryAfterSeconds } = checkRateLimit(clientIp);

    if (!allowed) {
      return NextResponse.json(
        {
          success: false,
          message: "Too many requests. Please try again later.",
        },
        {
          status: 429,
          headers: {
            "Retry-After": String(retryAfterSeconds),
          },
        },
      );
    }

    /* --------------------------------------------------------
       REQUEST SIZE — header check
       -------------------------------------------------------- */

    const contentLength = request.headers.get("content-length");

    if (contentLength && Number(contentLength) > MAX_REQUEST_SIZE) {
      return NextResponse.json(
        {
          success: false,
          message: "Request payload too large.",
        },
        { status: 413 },
      );
    }

    /* --------------------------------------------------------
       ORIGIN / CSRF PROTECTION
       -------------------------------------------------------- */

    const origin = request.headers.get("origin");
    const allowedOrigin = process.env.NEXT_PUBLIC_SITE_URL;

    if (
      process.env.NODE_ENV === "production" &&
      origin !== allowedOrigin
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Unauthorized origin.",
        },
        { status: 403 },
      );
    }

    /* --------------------------------------------------------
       PARSE & VALIDATE BODY — with actual size enforcement
       -------------------------------------------------------- */

    const rawText = await request.text();

    // Enforce actual body size in bytes (UTF-8 encoded)
    if (Buffer.byteLength(rawText, "utf8") > MAX_REQUEST_SIZE) {
      return NextResponse.json(
        {
          success: false,
          message: "Request payload too large.",
        },
        { status: 413 },
      );
    }

    let body: unknown;
    try {
      body = JSON.parse(rawText);
    } catch {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid request format.",
        },
        { status: 400 },
      );
    }

    const parsed = contactSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid form data.",
          errors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 },
      );
    }

    const data = parsed.data;

    /* --------------------------------------------------------
       SEND EMAIL — using cached transporter
       -------------------------------------------------------- */

    await getTransporter().sendMail({
      from: `"Logical Triangle Website" <${process.env.SMTP_FROM}>`,
      to: process.env.CONTACT_RECEIVER,
      replyTo: data.email,
      subject: `New Website Inquiry — ${data.fullName}`,

      text: `
New inquiry received from Logical Triangle website.

Name: ${data.fullName}

Organisation: ${data.organisation || "N/A"}

Email: ${data.email}

Phone: ${data.phone || "N/A"}

Service Interest: ${data.serviceInterest || "N/A"}

Budget: ${data.budget || "N/A"}

Message:
${data.message}
      `,
    });

    return NextResponse.json({
      success: true,
      message: "Inquiry submitted successfully.",
    });
  } catch (error) {
    // Log server-side only — never expose SMTP details to client
    console.error("Contact API error:", error);

    return NextResponse.json(
      {
        success: false,
        message:
          "Failed to send inquiry. Please try again later.",
      },
      { status: 500 },
    );
  }
}
