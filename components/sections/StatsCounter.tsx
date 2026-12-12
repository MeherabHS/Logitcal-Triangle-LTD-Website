"use client";

import { useEffect, useRef, useState } from "react";

import {
  getCompactStats,
  type CompactStat,
} from "@/lib/site-data";

import {
  colors,
  gradients,
} from "@/lib/site-data/brand";

/* ============================================================
   STATS COUNTER
   ============================================================ */

export interface StatItem {
  value: string;
  label: string;
}

interface StatsCounterProps {
  stats?: StatItem[];
  animate?: boolean;
  className?: string;
}

/* ============================================================
   HELPERS
   ============================================================ */

function parseNumericValue(value: string): {
  num: number;
  prefix: string;
  suffix: string;
} {
  const match = value.match(/^([^\d]*)(\d[\d,]*)(.*)$/);

  if (!match) {
    return {
      num: 0,
      prefix: "",
      suffix: value,
    };
  }

  const prefix = match[1] || "";
  const numStr = match[2].replace(/,/g, "");
  const suffix = match[3] || "";

  return {
    num: parseInt(numStr, 10) || 0,
    prefix,
    suffix,
  };
}

function formatNumber(num: number): string {
  return num.toLocaleString("en-US");
}

/* ============================================================
   ANIMATED VALUE
   ============================================================ */

function AnimatedValue({
  value,
  animate,
}: {
  value: string;
  animate: boolean;
}) {
  const { num, prefix, suffix } = parseNumericValue(value);

  const [displayValue, setDisplayValue] = useState(
    animate && num > 0 ? `${prefix}0${suffix}` : value,
  );

  const ref = useRef<HTMLSpanElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    // Respect prefers-reduced-motion media query
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!animate || num <= 0 || hasAnimated.current || prefersReducedMotion) {
      if (prefersReducedMotion) {
        setDisplayValue(value);
      }
      return;
    }

    let animFrameId: number | null = null;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;

          const duration = 1500;
          const startTime = performance.now();

          const tick = (now: number) => {
            const elapsed = now - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = Math.round(num * eased);

            setDisplayValue(
              `${prefix}${formatNumber(current)}${suffix}`,
            );

            if (progress < 1) {
              animFrameId = requestAnimationFrame(tick);
            }
          };

          animFrameId = requestAnimationFrame(tick);
        }
      },
      { threshold: 0.3 },
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      observer.disconnect();
      if (animFrameId !== null) {
        cancelAnimationFrame(animFrameId);
      }
    };
  }, [animate, num, prefix, suffix, value]);

  return <span ref={ref} aria-hidden="true">{displayValue}</span>;
}

/* ============================================================
   MAIN COMPONENT
   ============================================================ */

export default function StatsCounter({
  stats,
  animate = true,
  className = "",
}: StatsCounterProps) {
  const displayStats = stats || getCompactStats();

  return (
    <section
      aria-label="Company statistics"
      className={`relative overflow-hidden ${className}`}
      style={{
        background: gradients.statsBar,
      }}
    >
      {/* Dot-grid texture */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(255,255,255,0.05) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
        aria-hidden="true"
      />

      {/* Stats container */}
      <div className="relative mx-auto max-w-6xl px-4 py-5 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-3 lg:flex-nowrap lg:justify-between lg:gap-x-6">
          {displayStats.map(({ value, label }, index) => (
            <div
              key={label}
              className="relative flex items-center gap-2 px-3 py-2 lg:px-4"
            >
              {/* Screen reader text for complete statistic */}
              <span className="sr-only">
                {value} {label}
              </span>

              {/* Visual Value */}
              <span
                className="whitespace-nowrap text-2xl font-extrabold leading-none sm:text-3xl lg:text-3xl"
                style={{
                  color: colors.accent,
                  fontFamily: "var(--font-heading)",
                }}
                aria-hidden="true"
              >
                <AnimatedValue
                  value={value}
                  animate={animate}
                />
              </span>

              {/* Label */}
              <span
                className="whitespace-nowrap text-xs font-medium leading-tight sm:text-sm"
                style={{
                  color: colors.textOnDarkStrong,
                  fontFamily: "var(--font-body)",
                }}
              >
                {label}
              </span>

              {/* Divider */}
              {index < displayStats.length - 1 && (
                <div
                  className="absolute right-0 top-1/4 bottom-1/4 hidden w-px lg:block"
                  style={{
                    backgroundColor:
                      "rgba(255,255,255,0.15)",
                    marginRight: "-12px",
                  }}
                  aria-hidden="true"
                />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Bottom accent line */}
      <div
        className="absolute bottom-0 left-0 right-0 h-[2px]"
        style={{
          background: `linear-gradient(
            90deg,
            transparent,
            ${colors.accent} 30%,
            ${colors.accent} 70%,
            transparent
          )`,
        }}
        aria-hidden="true"
      />
    </section>
  );
}

/* ============================================================
   BACKWARD COMPATIBILITY
   ============================================================ */

export { getCompactStats as defaultStats };
