"use client";

import React, { useState } from "react";
import Link from "next/link";
import { MapPin, Mail, Phone, Send, ChevronDown } from "lucide-react";

import { colors, gradients, shadows } from "@/lib/site-data/brand";

const offices = [
  {
    label: "Dhaka Office",
    flag: "🇧🇩",
    city: "Dhaka, Bangladesh",
    address: "1286/3 Begum Rokeya Sarani,\nKazipara, Dhaka, Bangladesh",
    phone: "01842-99-1971",
    email: "info@logicaltriangle.com",
  },
  {
    label: "UK Office",
    flag: "🇬🇧",
    city: "London, United Kingdom",
    address: "124 Whitechapel Road,\nLondon E1 1JE,\nUnited Kingdom",
    phone: "+44 0203 6171244",
    email: "uk@logicaltriangle.com",
  },
];

const serviceOptions = [
  "Custom Software Development",
  "ERP Solutions",
  "Healthcare IT & Telemedicine",
  "Web & Mobile Applications",
  "Learning Management System",
  "Digital Content Creation",
  "Business Process Outsourcing",
  "Other",
];

const budgetOptions = [
  "Under $5,000",
  "$5,000 – $15,000",
  "$15,000 – $50,000",
  "$50,000 – $100,000",
  "Over $100,000",
  "Not sure yet",
];

function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const inputClass =
    "w-full rounded-lg border bg-white px-4 py-3 text-sm placeholder-gray-400 transition-all duration-200 focus:border-transparent focus:outline-none focus:ring-2";

  const labelClass = "mb-1.5 block text-sm font-semibold";

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      const formData = new FormData(e.currentTarget);

      const payload = {
        website: formData.get("website"),
        fullName: formData.get("fullName"),
        organisation: formData.get("organisation"),
        email: formData.get("email"),
        phone: formData.get("phone"),
        serviceInterest: formData.get("serviceInterest"),
        budget: formData.get("budget"),
        message: formData.get("message"),
      };

      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Failed to send inquiry.");
      }

      setSubmitted(true);
      e.currentTarget.reset();
    } catch (err) {
      console.error(err);

      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <div
          className="mb-4 flex h-16 w-16 items-center justify-center rounded-full"
          style={{ backgroundColor: colors.primarySoft }}
        >
          <Send size={28} style={{ color: colors.primary }} aria-hidden="true" />
        </div>

        <h3
          className="mb-2 text-xl font-bold"
          style={{
            color: colors.textPrimary,
            fontFamily: "var(--font-heading)",
          }}
        >
          Inquiry Sent
        </h3>

        <p
          style={{
            color: colors.textSecondary,
            fontFamily: "var(--font-body)",
            maxWidth: "24rem",
          }}
        >
          Thank you for reaching out. Our team will review your inquiry and
          respond within 1–2 business days.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="fullName"
            className={labelClass}
            style={{
              color: colors.textPrimary,
              fontFamily: "var(--font-body)",
            }}
          >
            Full Name <span className="text-red-500" aria-hidden="true">*</span>
          </label>

          <input
            id="fullName"
            name="fullName"
            type="text"
            required
            placeholder="Your full name"
            className={inputClass}
            style={{
              borderColor: colors.cardBorder,
              color: colors.textPrimary,
              fontFamily: "var(--font-body)",
            }}
          />
        </div>

        <div>
          <label
            htmlFor="organisation"
            className={labelClass}
            style={{
              color: colors.textPrimary,
              fontFamily: "var(--font-body)",
            }}
          >
            Organisation
          </label>

          <input
            id="organisation"
            name="organisation"
            type="text"
            placeholder="Company or institution name"
            className={inputClass}
            style={{
              borderColor: colors.cardBorder,
              color: colors.textPrimary,
              fontFamily: "var(--font-body)",
            }}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="email"
            className={labelClass}
            style={{
              color: colors.textPrimary,
              fontFamily: "var(--font-body)",
            }}
          >
            Email Address <span className="text-red-500" aria-hidden="true">*</span>
          </label>

          <input
            id="email"
            name="email"
            type="email"
            required
            placeholder="you@organisation.com"
            className={inputClass}
            style={{
              borderColor: colors.cardBorder,
              color: colors.textPrimary,
              fontFamily: "var(--font-body)",
            }}
          />
        </div>

        <div>
          <label
            htmlFor="phone"
            className={labelClass}
            style={{
              color: colors.textPrimary,
              fontFamily: "var(--font-body)",
            }}
          >
            Phone Number
          </label>

          <input
            id="phone"
            name="phone"
            type="tel"
            placeholder="+880 or +44..."
            className={inputClass}
            style={{
              borderColor: colors.cardBorder,
              color: colors.textPrimary,
              fontFamily: "var(--font-body)",
            }}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="serviceInterest"
            className={labelClass}
            style={{
              color: colors.textPrimary,
              fontFamily: "var(--font-body)",
            }}
          >
            Service Interest
          </label>

          <div className="relative">
            <select
              id="serviceInterest"
              name="serviceInterest"
              defaultValue=""
              className={`${inputClass} cursor-pointer appearance-none`}
              style={{
                borderColor: colors.cardBorder,
                color: colors.textPrimary,
                fontFamily: "var(--font-body)",
              }}
            >
              <option value="" disabled>
                Select a service
              </option>
              {serviceOptions.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>

            <ChevronDown
              size={16}
              className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
              aria-hidden="true"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="budget"
            className={labelClass}
            style={{
              color: colors.textPrimary,
              fontFamily: "var(--font-body)",
            }}
          >
            Project Budget
          </label>

          <div className="relative">
            <select
              id="budget"
              name="budget"
              defaultValue=""
              className={`${inputClass} cursor-pointer appearance-none`}
              style={{
                borderColor: colors.cardBorder,
                color: colors.textPrimary,
                fontFamily: "var(--font-body)",
              }}
            >
              <option value="" disabled>
                Select budget range
              </option>
              {budgetOptions.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>

            <ChevronDown
              size={16}
              className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
              aria-hidden="true"
            />
          </div>
        </div>
      </div>

      <div>
        <label
          htmlFor="message"
          className={labelClass}
          style={{
            color: colors.textPrimary,
            fontFamily: "var(--font-body)",
          }}
        >
          Message <span className="text-red-500" aria-hidden="true">*</span>
        </label>

        <textarea
          id="message"
          name="message"
          required
          rows={5}
          placeholder="Describe your project, requirements or questions..."
          className={`${inputClass} resize-none`}
          style={{
            borderColor: colors.cardBorder,
            color: colors.textPrimary,
            fontFamily: "var(--font-body)",
          }}
        />
      </div>

      {error && (
        <p
          className="text-sm"
          style={{
            color: "#DC2626",
            fontFamily: "var(--font-body)",
          }}
        >
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={loading}
        className="inline-flex w-full items-center justify-center gap-2 rounded-xl px-8 py-3.5 text-sm font-bold text-white transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
        style={{
          backgroundColor: colors.primary,
          fontFamily: "var(--font-heading)",
          boxShadow: shadows.primaryButton,
        }}
      >
        <Send size={15} aria-hidden="true" />
        {loading ? "Sending..." : "Send Inquiry"}
      </button>
    </form>
  );
}

export default function ContactPage() {
  return (
    <main id="main-content" role="main">
      <section
        aria-label="Contact Logical Triangle"
        className="relative overflow-hidden pb-20 pt-32"
        style={{ background: gradients.darkSection }}
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage:
              "linear-gradient(rgba(0,86,179,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(0,86,179,0.06) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h1
            className="mb-5 text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Let&apos;s Build Your Next{" "}
            <span style={{ color: colors.accent }}>Digital Solution</span>
          </h1>

          <p
            className="mx-auto w-full text-base leading-relaxed sm:text-lg"
            style={{
              color: colors.textOnDark,
              fontFamily: "var(--font-body)",
              maxWidth: "42rem",
            }}
          >
            Whether you need ERP, healthcare IT, mobile applications, LMS,
            custom software or business process outsourcing, our team is ready
            to discuss your requirements and propose a practical technology
            solution.
          </p>
        </div>
      </section>

      <section
        aria-label="Contact form and office information"
        className="py-20"
        style={{ backgroundColor: colors.lightBg }}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-[60%_40%]">
            <div
              className="rounded-2xl border p-8 shadow-sm"
              style={{
                backgroundColor: colors.white,
                borderColor: colors.cardBorder,
              }}
            >
              <h2
                className="mb-2 text-2xl font-bold"
                style={{
                  color: colors.textPrimary,
                  fontFamily: "var(--font-heading)",
                }}
              >
                Send an Inquiry
              </h2>

              <p
                className="mb-7 text-sm"
                style={{
                  color: colors.textSecondary,
                  fontFamily: "var(--font-body)",
                }}
              >
                Fill in the form below and our team will respond within 1–2
                business days.
              </p>

              <ContactForm />
            </div>

            <div className="space-y-5">
              {offices.map((office) => (
                <div
                  key={office.label}
                  className="rounded-2xl border p-6 shadow-sm"
                  style={{
                    backgroundColor: colors.white,
                    borderColor: colors.cardBorder,
                  }}
                >
                  <div className="mb-3 flex items-center gap-2">
                    <span aria-hidden="true" className="text-lg">
                      {office.flag}
                    </span>

                    <div>
                      <p
                        className="text-xs font-bold uppercase tracking-widest"
                        style={{
                          color: colors.primary,
                          fontFamily: "var(--font-body)",
                        }}
                      >
                        {office.label}
                      </p>

                      <p
                        className="text-sm font-semibold"
                        style={{
                          color: colors.textPrimary,
                          fontFamily: "var(--font-heading)",
                        }}
                      >
                        {office.city}
                      </p>
                    </div>
                  </div>

                  <div className="mb-3 flex gap-3">
                    <MapPin
                      size={14}
                      className="mt-0.5 flex-shrink-0"
                      style={{ color: colors.primary }}
                      aria-hidden="true"
                    />

                    <p
                      className="whitespace-pre-line text-sm leading-relaxed"
                      style={{
                        color: colors.textSecondary,
                        fontFamily: "var(--font-body)",
                      }}
                    >
                      {office.address}
                    </p>
                  </div>

                  <div className="space-y-1.5">
                    <a
                      href={`tel:${office.phone.replace(/\s/g, "")}`}
                      className="flex items-center gap-2 text-sm transition-colors duration-200"
                      style={{
                        color: colors.textSecondary,
                        fontFamily: "var(--font-body)",
                      }}
                    >
                      <Phone
                        size={13}
                        style={{ color: colors.accent }}
                        aria-hidden="true"
                      />
                      {office.phone}
                    </a>

                    <a
                      href={`mailto:${office.email}`}
                      className="flex items-center gap-2 text-sm transition-colors duration-200"
                      style={{
                        color: colors.textSecondary,
                        fontFamily: "var(--font-body)",
                      }}
                    >
                      <Mail
                        size={13}
                        style={{ color: colors.accent }}
                        aria-hidden="true"
                      />
                      {office.email}
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section
        aria-label="Final call to action"
        className="py-16"
        style={{ background: gradients.cta }}
      >
        <div
          className="mx-auto px-4 text-center sm:px-6 lg:px-8"
          style={{ maxWidth: "42rem" }}
        >
          <h2
            className="mb-4 text-2xl font-bold text-white sm:text-3xl"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Ready to start a conversation?
          </h2>

          <p
            className="mx-auto mb-8 w-full text-base leading-relaxed"
            style={{
              color: colors.textOnDarkStrong,
              fontFamily: "var(--font-body)",
              maxWidth: "32rem",
            }}
          >
            Share your requirement and our team will get back to you with the
            next steps.
          </p>

          <Link
            href="#main-content"
            onClick={(e) => {
              e.preventDefault();
              document
                .querySelector("form")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
            className="inline-flex items-center gap-2 rounded-xl px-8 py-4 text-sm font-bold transition-all duration-200 hover:-translate-y-0.5"
            style={{
              backgroundColor: colors.accent,
              color: colors.darkBg,
              fontFamily: "var(--font-heading)",
              boxShadow: shadows.accentButton,
            }}
          >
            <Send size={15} aria-hidden="true" />
            Send Inquiry
          </Link>
        </div>
      </section>
    </main>
  );
}
