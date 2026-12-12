import type { Metadata } from "next";

import ServiceTemplate, { type ServiceContent } from "@/components/page/ServiceTemplate";

export const metadata: Metadata = {
  alternates: { canonical: "/products-services/training-management-software" },
  title: "Training Management Software",
  description:
    "Plan, deliver and track training programmes, attendance, assessments and certificates in one system, from Logical Triangle Ltd.",
};

const content: ServiceContent = {
  href: "/products-services/training-management-software",
  hero: {
    eyebrow: "Training software",
    title: "Plan, run and track every training programme.",
    lead: "One system for courses, enrolment, attendance, assessments and certificates, from staff onboarding to professional certification.",
    primary: "Request a demo",
    image: "/photos/training-lab.jpg",
    imageAlt: "Seen from above: people working on laptops around a long training-room table",
  },
  overview: {
    title: "Every part of training, in one place.",
    paragraphs: [
      "Our Training Management Software gives organisations a structured, digital way to run the whole training cycle: designing and scheduling programmes, tracking learners, assessing them and issuing certificates.",
      "Whether you run internal staff development, professional certification courses or required compliance training, administrators, trainers and learners each get the tools they need.",
    ],
  },
  features: {
    eyebrow: "What it does",
    title: "Six jobs it takes off your hands.",
    items: [
      { title: "Courses and programmes", text: "Create, schedule and manage courses, modules and learning paths for different groups and departments." },
      { title: "Enrolment and tracking", text: "Registration, attendance, progress and completion records across every training activity." },
      { title: "Assessment", text: "Online tests, quizzes and practical evaluations, with automatic scoring and performance reports." },
      { title: "Certificates", text: "Digital certificates on completion, with expiry tracking and renewals handled automatically." },
      { title: "Reports", text: "Completion rates, skill gaps, training effectiveness and return on investment, ready for management." },
      { title: "Trainers and resources", text: "Trainer profiles and course assignments, plus venues, equipment and materials." },
    ],
  },
  audience: {
    title: "Built for organisations that train people.",
    lead: "Used wherever structured learning and certificate tracking matter.",
    items: [
      "Staff onboarding and skills development",
      "Government and public sector training",
      "Continuing education for health professionals",
      "NGO capacity building",
      "Faculty development in education",
      "IT and technical certification centres",
      "Compliance and regulatory training",
      "Sales and customer service teams",
    ],
    image: "/photos/developer-yellow.jpg",
    imageAlt: "A developer in a yellow T-shirt working on a laptop",
  },
  steps: {
    title: "From setup to go-live in weeks.",
    items: [
      { title: "Needs assessment", text: "We study your training needs, current processes and structure to plan the setup." },
      { title: "System setup", text: "Your course catalogue, user roles, assessment templates and certificate rules go in." },
      { title: "Content migration", text: "Existing materials, course content and past records are imported and organised." },
      { title: "Admin training", text: "Administrators, instructors and HR staff learn to run the system and its reports." },
      { title: "Learner onboarding", text: "Accounts are created, courses assigned and the system launched with our support." },
      { title: "Ongoing support", text: "Technical support, updates and performance tuning for as long as you subscribe." },
    ],
  },
  reasons: [
    { title: "Configured for you", text: "Set up around your course structure, roles and reporting, because every organisation trains differently." },
    { title: "Dhaka and London", text: "Local implementation support from Dhaka, with our London team for UK clients." },
    { title: "Affordable licensing", text: "Flexible pricing for organisations of every size, from small NGOs to large companies." },
    { title: "Keeps improving", text: "Regular updates, new features and dedicated support keep the system current." },
  ],
  cta: {
    title: "Ready to modernise your training?",
    text: "Book a free consultation and a demonstration set up for your training programmes.",
    button: "Request a demo",
  },
};

export default function TrainingManagementPage() {
  return <ServiceTemplate c={content} />;
}
