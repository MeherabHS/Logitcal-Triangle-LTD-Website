import type { Metadata } from "next";

import ServiceTemplate, { type ServiceContent } from "@/components/page/ServiceTemplate";

export const metadata: Metadata = {
  alternates: { canonical: "/products-services/mobile-game-development" },
  title: "Mobile Game Development",
  description:
    "Educational and awareness games for Android and iOS, plus gamified learning, designed and built by Logical Triangle in Dhaka.",
};

const content: ServiceContent = {
  href: "/products-services/mobile-game-development",
  hero: {
    eyebrow: "Mobile games",
    title: "Games that teach, train and engage.",
    lead: "Mobile games for Android and iOS, from casual games to educational simulations and corporate gamification.",
    primary: "Discuss your game",
    image: "/photos/phone-game.jpg",
    imageAlt: "Hands holding a phone with a puzzle game on screen",
  },
  overview: {
    title: "Games with a purpose.",
    paragraphs: [
      "We build mobile games that go beyond entertainment: digital experiences that help organisations engage people, deliver training and build awareness through play.",
      "Whether you need a casual game for a campaign, an educational game for a school programme or a training simulation for staff, our team handles everything from concept to app store launch.",
    ],
  },
  features: {
    eyebrow: "What we do",
    title: "The whole game, from concept to launch.",
    items: [
      { title: "2D and 3D games", text: "Games built with Unity and native frameworks for smooth play on Android and iOS." },
      { title: "Design and art", text: "Concept, characters, environments, interface and animation for your audience." },
      { title: "Performance", text: "Tuned game logic, compressed assets and fast rendering across many devices." },
      { title: "Multiplayer and social", text: "Real-time multiplayer, leaderboards, achievements and sharing." },
      { title: "Monetisation", text: "In-app purchases, rewarded ads, subscriptions and analytics, when you need revenue." },
      { title: "Educational games", text: "Learning games, training simulations and gamified courses for institutions." },
    ],
  },
  audience: {
    title: "Games we build.",
    lead: "Our work spans entertainment, education and enterprise.",
    items: [
      "Casual and hyper-casual games",
      "Educational games for schools",
      "Corporate training simulations",
      "Health and wellness games",
      "Puzzle, strategy and adventure",
      "Branded campaign games",
      "Children's learning games",
      "Government and NGO awareness games",
    ],
    image: "/photos/schoolchildren.jpg",
    imageAlt: "Schoolchildren at their desks in a Bangladeshi classroom",
  },
  steps: {
    title: "From concept to launch.",
    items: [
      { title: "Concept", text: "Game idea, mechanics, story, art direction and monetisation, written down." },
      { title: "Prototype", text: "A playable prototype to test the core mechanics and gather early feedback." },
      { title: "Art and sound", text: "Art, animation, sound effects and music in the approved style." },
      { title: "Development", text: "The full game, with backend, analytics, ads and purchases wired in." },
      { title: "Testing", text: "Device testing, performance profiling and gameplay balancing." },
      { title: "Launch", text: "Store submission, launch support, updates and performance monitoring." },
    ],
  },
  cta: {
    title: "Have a game idea? Let's build it.",
    text: "Share your concept and we will send a development proposal, timeline and cost estimate.",
    button: "Discuss your game",
  },
};

export default function MobileGamePage() {
  return <ServiceTemplate c={content} />;
}
