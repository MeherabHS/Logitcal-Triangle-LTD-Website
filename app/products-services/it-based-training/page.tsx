import type { Metadata } from "next";

import ServiceTemplate, { type ServiceContent } from "@/components/page/ServiceTemplate";

export const metadata: Metadata = {
  alternates: { canonical: "/products-services/it-based-training" },
  title: "IT Based Training",
  description:
    "Practical IT training from Logical Triangle: ERP and software user training, digital skills and IT fundamentals for teams and institutions.",
};

const content: ServiceContent = {
  href: "/products-services/it-based-training",
  hero: {
    eyebrow: "IT training",
    title: "Practical IT skills for your whole team.",
    lead: "Structured training for individuals, corporate teams and institutions, from computer basics to the systems they use every day, taught by experienced trainers.",
    primary: "Enquire about training",
    image: "/photos/classroom-dhaka.jpg",
    imageAlt: "A teacher writing on the board in a Bangladeshi classroom",
  },
  overview: {
    title: "Digital skills across your organisation.",
    paragraphs: [
      "Our IT training helps organisations build the digital skills their teams need to work well with technology. From basic computer literacy to advanced system training, our programmes are practical, structured and fitted to your context.",
      "We work with companies, government institutions, NGOs and schools to design and run training that measurably improves staff skills and system adoption.",
    ],
  },
  features: {
    eyebrow: "Courses",
    title: "What we teach.",
    items: [
      { title: "Software applications", text: "Hands-on training in ERP systems, office tools, accounting software and the business apps you use." },
      { title: "IT basics and digital skills", text: "Computer operation, the internet, digital communication and basic software skills." },
      { title: "System user training", text: "Role-based training for staff using our ERP, LMS, training and custom systems." },
      { title: "Corporate workshops", text: "Workshops for teams on specific tools, workflows and digital change." },
      { title: "Certification preparation", text: "Structured preparation for professional IT certifications that fit your team's roles." },
      { title: "Digital literacy", text: "Broad training for organisations going digital or onboarding non-technical staff." },
    ],
  },
  extra: {
    eyebrow: "Delivery",
    title: "Four ways to learn.",
    lead: "Choose the format that suits your team, or mix them.",
    cards: [
      { title: "Classroom", text: "Trainer-led sessions at our Dhaka office or at your premises." },
      { title: "Online", text: "Live virtual sessions and self-paced modules, from anywhere." },
      { title: "Blended", text: "Classroom teaching, online content and practical assignments together." },
      { title: "On-site", text: "Training at your workplace, built around your own systems and workflows." },
    ],
  },
  audience: {
    title: "Who we train.",
    items: [
      "Corporate staff and managers",
      "Government and public sector staff",
      "NGO and development teams",
      "Health professionals using digital systems",
      "Faculty and school administrators",
      "New graduates entering IT",
      "Small business owners",
      "Users of our own systems",
    ],
    image: "/photos/team-table.jpg",
    imageAlt: "Four people working on laptops around a shared desk",
  },
  steps: {
    title: "How we deliver training.",
    items: [
      { title: "Needs analysis", text: "We assess current skills, find the gaps and set the training goals." },
      { title: "Programme design", text: "A curriculum with the right content, exercises and assessments." },
      { title: "Materials", text: "Guides, exercises and reference documents for every participant." },
      { title: "Delivery", text: "Sessions by experienced IT trainers, in the format you choose." },
      { title: "Assessment", text: "Practical exercises, quizzes or skills demonstrations." },
      { title: "Certificates", text: "Certificates of completion, plus follow-up support to make it stick." },
    ],
  },
  reasons: [
    { title: "We know the systems", text: "Our trainers know the systems we build first-hand, so training is accurate and practical." },
    { title: "Fitted to you", text: "Content adapted to your workflows, terms and user roles." },
    { title: "Based in Dhaka", text: "Training at our Dhaka office or your premises, with online options for remote teams." },
    { title: "Certificates included", text: "Certificates of completion for professional development records." },
  ],
  cta: {
    title: "Ready to upskill your team?",
    text: "Tell us what your team needs and we will design a programme that fits your organisation.",
    button: "Enquire about training",
  },
};

export default function ItTrainingPage() {
  return <ServiceTemplate c={content} />;
}
