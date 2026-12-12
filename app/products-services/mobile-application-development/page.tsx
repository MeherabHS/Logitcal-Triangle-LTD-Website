import type { Metadata } from "next";

import ServiceTemplate, { type ServiceContent } from "@/components/page/ServiceTemplate";

export const metadata: Metadata = {
  alternates: { canonical: "/products-services/mobile-application-development" },
  title: "Mobile Application Development",
  description:
    "Custom Android, iOS and cross-platform apps for businesses, NGOs, health programmes and government, built by Logical Triangle in Dhaka.",
};

const content: ServiceContent = {
  href: "/products-services/mobile-application-development",
  hero: {
    eyebrow: "Mobile apps",
    title: "Mobile apps built for real work.",
    lead: "Custom Android, iOS and cross-platform apps for businesses, NGOs, health programmes and government, with clean design, secure architecture and reliable performance.",
    primary: "Discuss your app",
    image: "/photos/phone-user.jpg",
    imageAlt: "A woman in a park looking at her phone",
  },
  overview: {
    title: "Software for the device everyone carries.",
    paragraphs: [
      "We build mobile apps that help organisations extend their services, improve field work and reach people on the devices they use every day. Our team has built apps for healthcare, enterprise, NGO, government and commercial clients in Bangladesh and abroad.",
      "Every app is designed around how its users really work, not a generic template. We focus on practical usability, reliable performance and long-term maintainability.",
    ],
  },
  features: {
    eyebrow: "What we do",
    title: "The full mobile build, end to end.",
    items: [
      { title: "Android and iOS", text: "Native apps built to each platform's best practices, for the best performance and feel." },
      { title: "Cross-platform", text: "One codebase in React Native or Flutter for both Android and iOS, saving cost and time." },
      { title: "Secure architecture", text: "Encryption, secure sign-in, data protection and mobile security standards from the start." },
      { title: "Performance", text: "Fast loading, smooth interaction, careful battery use and efficient network requests." },
      { title: "Backend and APIs", text: "Connections to your systems, payment gateways, maps, notifications and cloud services." },
      { title: "Analytics and monitoring", text: "In-app analytics, crash reports and performance monitoring to keep improving the app." },
    ],
  },
  audience: {
    title: "Apps we build.",
    lead: "Our mobile work spans many kinds of app, across sectors.",
    items: [
      "Workforce management",
      "Patient and clinic apps",
      "E-commerce and retail",
      "Field service and logistics",
      "NGO beneficiary management",
      "Education and e-learning",
      "Government service delivery",
      "Banking and financial services",
    ],
    image: "/photos/phone-camera.jpg",
    imageAlt: "A man holding up a phone to take a photo in a crowded room",
  },
  steps: {
    title: "From idea to app store.",
    items: [
      { title: "Discovery", text: "Goals, users, features, technical needs and the timeline, agreed up front." },
      { title: "Design", text: "Wireframes, prototypes and visual designs, reviewed with you before any code." },
      { title: "Development", text: "Short sprints with regular builds, code reviews and demos at each milestone." },
      { title: "Testing", text: "Checks across devices, OS versions and network conditions for reliability." },
      { title: "Store submission", text: "We handle Google Play and App Store submission, review and compliance." },
      { title: "After launch", text: "Bug fixes, OS updates, new features and performance monitoring." },
    ],
  },
  reasons: [
    { title: "Experienced team", text: "Our developers have built apps for healthcare, enterprise, NGO and government clients." },
    { title: "Designed for users", text: "Practical, easy workflows, so people actually adopt the app and benefit from it." },
    { title: "Secure and scalable", text: "Security best practices and an architecture that grows with your organisation." },
    { title: "Support after launch", text: "Maintenance, OS compatibility updates and new features after the app goes live." },
  ],
  cta: {
    title: "Ready to build your app?",
    text: "Share your requirements and we will send a detailed proposal and development timeline.",
    button: "Discuss your app",
  },
};

export default function MobileAppPage() {
  return <ServiceTemplate c={content} />;
}
