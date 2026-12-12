"use client";

import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import Script from "next/script";
import { ArrowRight, Check, ChevronDown, LoaderCircle } from "lucide-react";

// Cloudflare Turnstile ("I'm human" check). Off unless the site is built with NEXT_PUBLIC_TURNSTILE_SITE_KEY;
// nginx (deploy/lt-forms.js) then refuses any message without a valid token.
const SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
type Turnstile = {
  render: (el: HTMLElement, opts: Record<string, string>) => string;
  reset: (id: string) => void;
  remove: (id: string) => void;
};
declare global {
  interface Window {
    turnstile?: Turnstile;
  }
}

const budgets = ["Under $5,000", "$5,000 – $15,000", "$15,000 – $50,000", "$50,000 – $100,000", "Over $100,000", "Not sure yet"];
const FAILED = "Your message did not send. Please try again, or email info@logicaltriangle.co.";

const input =
  "mt-2 block w-full rounded-md border border-line bg-white px-4 py-3 text-base text-ink transition placeholder:text-ink-2/60 hover:border-ink-2/40 focus:border-blue focus:outline-none focus:ring-4 focus:ring-blue/15 user-invalid:border-red-600 user-invalid:ring-red-600/15";

function Field({ label, optional, children }: { label: string; optional?: boolean; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="text-sm font-semibold">
        {label} {optional && <span className="font-normal text-ink-2">(optional)</span>}
      </span>
      {children}
    </label>
  );
}

function Select({ name, options, placeholder }: { name: string; options: string[]; placeholder: string }) {
  return (
    <span className="relative block">
      <select name={name} defaultValue="" className={`${input} appearance-none pr-10`}>
        <option value="">{placeholder}</option>
        {options.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
      <ChevronDown className="pointer-events-none absolute right-3 top-[calc(50%+4px)] h-4 w-4 -translate-y-1/2 text-ink-2" aria-hidden />
    </span>
  );
}

export default function ContactForm({ services }: { services: string[] }) {
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState("");
  const humanBox = useRef<HTMLDivElement>(null);
  const widget = useRef<string | null>(null);

  // Explicit render, so the check also appears after moving between pages (the script loads only once)
  const renderHumanCheck = useCallback(() => {
    if (!SITE_KEY || !window.turnstile || !humanBox.current || widget.current) return;
    widget.current = window.turnstile.render(humanBox.current, { sitekey: SITE_KEY, theme: "light", size: "flexible" });
  }, []);
  useEffect(() => {
    renderHumanCheck();
    return () => {
      if (widget.current) window.turnstile?.remove(widget.current);
      widget.current = null;
    };
  }, [renderHumanCheck, status]);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");
    setError("");
    try {
      // Handled by nginx (deploy/lt-forms.js), which validates again and emails the team
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      const json = await res.json().catch(() => ({}));
      // Only show the server's message when it is a short string; React renders it as text, never HTML
      if (!res.ok) throw new Error(typeof json.error === "string" && json.error.length < 300 ? json.error : FAILED);
      form.reset();
      setStatus("sent");
    } catch (err) {
      setError(err instanceof Error && err.message !== "Failed to fetch" ? err.message : FAILED);
      setStatus("idle");
      if (widget.current) window.turnstile?.reset(widget.current); // tokens are single-use
    }
  }

  if (status === "sent") {
    return (
      <div role="status" className="flex min-h-[420px] flex-col items-start justify-center">
        <span className="grid h-14 w-14 place-items-center rounded-full bg-blue text-white">
          <Check className="h-7 w-7" aria-hidden />
        </span>
        <h2 className="mt-6 text-3xl">Thank you. Your message is with us.</h2>
        <p className="mt-4 max-w-md text-lg leading-relaxed text-ink-2">
          Someone from our Dhaka team will reply by email. If it is urgent, call us on +880 1842-99-1971.
        </p>
        <button type="button" onClick={() => setStatus("idle")} className="link mt-8 font-semibold text-blue">
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-6" noValidate={false}>
      {/* Honeypot: hidden from people, filled by bots; nginx fakes success when it is set */}
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <Field label="Your name">
          <input name="fullName" required minLength={2} maxLength={100} autoComplete="name" className={input} />
        </Field>
        <Field label="Organisation" optional>
          <input name="organisation" maxLength={150} autoComplete="organization" className={input} />
        </Field>
        <Field label="Email">
          <input name="email" type="email" required maxLength={150} autoComplete="email" className={input} />
        </Field>
        <Field label="Phone" optional>
          <input
            name="phone"
            type="tel"
            maxLength={40}
            pattern="[0-9+()\-.\s]{6,40}"
            autoComplete="tel"
            placeholder="+880 …"
            className={input}
          />
        </Field>
        <Field label="What do you need?" optional>
          <Select name="serviceInterest" options={[...services, "Something else"]} placeholder="Choose a service" />
        </Field>
        <Field label="Budget" optional>
          <Select name="budget" options={budgets} placeholder="Choose a range" />
        </Field>
      </div>

      <Field label="Tell us about the project">
        <textarea
          name="message"
          required
          minLength={10}
          maxLength={3000}
          rows={6}
          placeholder="What does your organisation do, and what should the software handle?"
          className={`${input} resize-y`}
        />
      </Field>

      {SITE_KEY && (
        <>
          <Script
            src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
            strategy="afterInteractive"
            onReady={renderHumanCheck}
          />
          {/* Turnstile puts its token in a hidden cf-turnstile-response field here, so it is sent with the form */}
          <div ref={humanBox} className="min-h-[65px]" />
        </>
      )}

      {error && (
        <p role="alert" className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
          {error}
        </p>
      )}

      <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
        <button type="submit" disabled={status === "sending"} className="btn btn-blue">
          {status === "sending" ? (
            <>
              Sending <LoaderCircle className="h-4 w-4 animate-spin" aria-hidden />
            </>
          ) : (
            <>
              Send message <ArrowRight className="h-4 w-4" aria-hidden />
            </>
          )}
        </button>
        <p className="text-sm text-ink-2">We only use your details to reply to you.</p>
      </div>
    </form>
  );
}
