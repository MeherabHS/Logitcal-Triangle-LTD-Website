import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, ArrowRight, Gamepad2, Palette, Zap, Users, BarChart3, Shield } from "lucide-react";
import ServiceJsonLd from "@/components/seo/ServiceJsonLd";

export const metadata: Metadata = {
  alternates: { canonical: "/products-services/mobile-game-development" },
  title: "Mobile Game Development",
  description:
    "Educational and awareness games for Android and iOS, plus gamified learning, designed and built by Logical Triangle in Dhaka.",
};


function ServiceImage({
  alt,
  height = "h-64",
  priority = false,
}: {
  alt: string;
  height?: string;
  priority?: boolean;
}) {
  return (
    <div className={`relative w-full ${height} rounded-xl overflow-hidden`}>
      <Image
        src="/assets/services/mobile-game.jpg"
        alt={alt}
        fill
        priority={priority}
        className="object-cover"
        sizes="(max-width: 768px) 100vw, 50vw"
      />
    </div>
  );
}

const features = [
  { icon: Gamepad2, title: "2D & 3D Game Development", desc: "Engaging 2D and 3D mobile games built with Unity and native frameworks for smooth gameplay on Android and iOS." },
  { icon: Palette, title: "Game Design & Art", desc: "Custom game concept design, character art, environment design, UI/UX and animation tailored to your target audience." },
  { icon: Zap, title: "Performance Optimisation", desc: "Optimised game logic, asset compression and rendering performance for smooth gameplay across a wide range of devices." },
  { icon: Users, title: "Multiplayer & Social Features", desc: "Real-time multiplayer, leaderboards, achievements, social sharing and in-game community features." },
  { icon: BarChart3, title: "Monetisation Integration", desc: "In-app purchases, rewarded ads, subscription models and analytics integration for revenue generation." },
  { icon: Shield, title: "Educational & Serious Games", desc: "Purpose-built educational games, training simulations and gamified learning experiences for institutional clients." },
];

const gameTypes = [
  "Casual and hyper-casual mobile games",
  "Educational games for schools and training",
  "Corporate gamification and training simulations",
  "Health and wellness engagement games",
  "Puzzle, strategy and adventure games",
  "Branded games for marketing campaigns",
  "Children's learning and development games",
  "Government and NGO awareness games",
];

const process = [
  { step: "01", title: "Concept & Design", desc: "Game concept, mechanics, story, art direction and monetisation strategy are defined and documented." },
  { step: "02", title: "Prototype", desc: "A playable prototype is built to validate core mechanics and gather early feedback before full development." },
  { step: "03", title: "Art & Asset Production", desc: "All game art, animations, sound effects and music are produced to match the approved visual style." },
  { step: "04", title: "Development & Integration", desc: "Full game development with backend integration, analytics, ads and in-app purchase systems." },
  { step: "05", title: "Testing & QA", desc: "Comprehensive testing across devices, performance profiling and gameplay balance adjustments." },
  { step: "06", title: "Launch & Support", desc: "App store submission, launch support, post-release updates and ongoing performance monitoring." },
];

export default function MobileGameDevelopmentPage() {
  return (
    <main id="main-content" role="main">
      <ServiceJsonLd href="/products-services/mobile-game-development" />

      {/* ── HERO ── */}
      <section
        className="relative overflow-hidden pt-32 pb-20"
        style={{ background: "linear-gradient(180deg, #071B2F 0%, #0B1F33 100%)" }}
        aria-label="Mobile Game Development hero"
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

        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1
                className="text-4xl sm:text-5xl font-extrabold leading-tight tracking-tight text-white mb-5"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                Mobile Game{" "}
                <span style={{ color: "#FFC400" }}>
                  Development
                </span>
              </h1>

              <p
                className="text-base leading-relaxed mb-8"
                style={{
                  color: "rgba(234,244,255,0.78)",
                  fontFamily: "var(--font-body)",
                  maxWidth: "480px",
                }}
              >
                Custom mobile game development for Android and iOS — from casual entertainment games to educational simulations and corporate gamification solutions designed to engage, train and inspire your audience.
              </p>

              <div className="flex flex-wrap gap-3">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-bold text-sm transition-all duration-200 hover:-translate-y-0.5"
                  style={{
                    backgroundColor: "#FFC400",
                    color: "#071B2F",
                    fontFamily: "var(--font-heading)",
                    boxShadow: "0 4px 14px rgba(255,196,0,0.3)",
                  }}
                >
                  Discuss Your Game
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>

                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-bold text-sm transition-all duration-200 hover:bg-white/10"
                  style={{
                    color: "#ffffff",
                    border: "2px solid rgba(255,255,255,0.3)",
                    fontFamily: "var(--font-heading)",
                  }}
                >
                  Get a Quote
                </Link>
              </div>
            </div>

            <ServiceImage
              alt="Mobile game screens showing 2D gameplay, educational game interface and leaderboard"
              height="h-72"
              priority
            />
          </div>
        </div>
      </section>

      {/* ── OVERVIEW ── */}
      <section className="py-16 bg-white" aria-label="Overview">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h2 className="text-3xl font-bold text-[#071B2F] mb-4" style={{ fontFamily: "var(--font-heading)" }}>
              Games That Entertain, Educate and Engage
            </h2>

            <div
              className="h-[3px] rounded-full mb-5"
              style={{
                background: "linear-gradient(90deg, #0056B3, #FFC400)",
                maxWidth: "160px",
              }}
              aria-hidden="true"
            />

            <p className="text-base text-gray-600 leading-relaxed mb-4" style={{ fontFamily: "var(--font-body)" }}>
              Logical Triangle Ltd develops mobile games that go beyond entertainment — we build purposeful digital experiences that help organisations engage users, deliver training content and build brand awareness through interactive gameplay.
            </p>

            <p className="text-base text-gray-600 leading-relaxed" style={{ fontFamily: "var(--font-body)" }}>
              Whether you need a casual game for a marketing campaign, an educational game for a school programme or a corporate training simulation, our team handles the full development lifecycle from concept to app store launch.
            </p>
          </div>
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section className="py-16" style={{ backgroundColor: "#F4F8FF" }} aria-label="Key features">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-[#071B2F] mb-3" style={{ fontFamily: "var(--font-heading)" }}>
              Full-Cycle Game Development Services
            </h2>

            <div
              className="h-[3px] rounded-full"
              style={{
                background: "linear-gradient(90deg, #0056B3, #FFC400)",
                maxWidth: "160px",
              }}
              aria-hidden="true"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="bg-white border border-[#D8E8FF] rounded-xl p-6 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200"
              >
                <div className="w-11 h-11 rounded-lg bg-[#EAF4FF] flex items-center justify-center mb-4">
                  <Icon size={20} className="text-[#0056B3]" aria-hidden="true" />
                </div>

                <h3 className="text-base font-bold text-[#071B2F] mb-2" style={{ fontFamily: "var(--font-heading)" }}>
                  {title}
                </h3>

                <p className="text-sm text-gray-600 leading-relaxed" style={{ fontFamily: "var(--font-body)" }}>
                  {desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── GAME TYPES ── */}
      <section className="py-16 bg-white" aria-label="Game types">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-[#071B2F] mb-4" style={{ fontFamily: "var(--font-heading)" }}>
                Types of Games We Build
              </h2>

              <div
                className="h-[3px] rounded-full mb-5"
                style={{
                  background: "linear-gradient(90deg, #0056B3, #FFC400)",
                  maxWidth: "160px",
                }}
                aria-hidden="true"
              />

              <p className="text-base text-gray-600 leading-relaxed mb-6" style={{ fontFamily: "var(--font-body)" }}>
                Our game development experience spans entertainment, education and enterprise applications.
              </p>

              <div className="space-y-3">
                {gameTypes.map((type) => (
                  <div key={type} className="flex items-start gap-3">
                    <CheckCircle2
                      size={16}
                      className="text-[#0056B3] flex-shrink-0 mt-0.5"
                      aria-hidden="true"
                    />

                    <span className="text-sm text-gray-700" style={{ fontFamily: "var(--font-body)" }}>
                      {type}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <ServiceImage
              alt="Game portfolio showing educational, casual and corporate gamification examples"
              height="h-80"
            />
          </div>
        </div>
      </section>

      {/* ── PROCESS ── */}
      <section className="py-16" style={{ backgroundColor: "#F4F8FF" }} aria-label="Development process">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-[#071B2F] mb-3" style={{ fontFamily: "var(--font-heading)" }}>
              From Concept to Launch
            </h2>

            <div
              className="h-[3px] rounded-full"
              style={{
                background: "linear-gradient(90deg, #0056B3, #FFC400)",
                maxWidth: "160px",
              }}
              aria-hidden="true"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {process.map(({ step, title, desc }) => (
              <div key={step} className="relative p-6 rounded-xl border border-[#D8E8FF] bg-white">
                <div
                  className="text-4xl font-extrabold mb-3"
                  style={{
                    color: "rgba(0,86,179,0.12)",
                    fontFamily: "var(--font-heading)",
                  }}
                >
                  {step}
                </div>

                <h3 className="text-base font-bold text-[#071B2F] mb-2" style={{ fontFamily: "var(--font-heading)" }}>
                  {title}
                </h3>

                <p className="text-sm text-gray-600 leading-relaxed" style={{ fontFamily: "var(--font-body)" }}>
                  {desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section
        className="py-16"
        style={{
          background: "linear-gradient(135deg, #0056B3 0%, #004494 100%)",
        }}
        aria-label="Get a quote"
      >
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2
            className="text-3xl font-extrabold text-white mb-4"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Have a Game Idea? Let&apos;s Build It.
          </h2>

          <p
            className="text-base mb-8"
            style={{
              color: "rgba(234,244,255,0.82)",
              fontFamily: "var(--font-body)",
            }}
          >
            Share your concept with Logical Triangle Ltd and we will provide a development proposal, timeline and cost estimate.
          </p>

          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl font-bold text-sm transition-all duration-200 hover:-translate-y-0.5"
            style={{
              backgroundColor: "#FFC400",
              color: "#071B2F",
              fontFamily: "var(--font-heading)",
              boxShadow: "0 4px 18px rgba(255,196,0,0.35)",
            }}
          >
            Get a Quote
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </main>
  );
}