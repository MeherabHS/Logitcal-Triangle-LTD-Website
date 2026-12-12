import type { LucideIcon } from "lucide-react"
import {
  Database,
  BookOpen,
  Smartphone,
  Gamepad2,
  Search,
  GraduationCap,
} from "lucide-react"

export interface Service {
  id: string
  title: string
  shortTitle: string
  description: string
  fullDescription: string
  icon: LucideIcon
  href: string
  image: string
  features: string[]
  cta: string
  active: boolean
  order: number
  showInNav: boolean
  showInFooter: boolean
  showOnHomepage: boolean
}

export const services: Service[] = [
  {
    id: "complete-erp",
    title: "Complete ERP Software",
    shortTitle: "ERP Software",
    description:
      "Logical Triangle Ltd's integrated ERP platform unifies HRM & Payroll, Financial Accounts, Purchase, Inventory, Commercial Management, Production Management and Sales Management into one secure, scalable system.",
    fullDescription:
      "Logical Triangle Ltd's integrated ERP platform unifies HRM & Payroll, Financial Accounts, Purchase, Inventory, Commercial Management, Production Management and Sales Management into one secure, scalable system — tested and deployed across apparel, healthcare, education and enterprise clients.",
    icon: Database,
    href: "/products-services/complete-erp-software",
    image: "/assets/services/erp.jpg",
    features: [
      "HRM & Payroll",
      "Financial Accounts",
      "Purchase & Inventory",
      "Production Management",
      "Sales & Commercial Management",
    ],
    cta: "Explore ERP Software",
    active: true,
    order: 1,
    showInNav: true,
    showInFooter: true,
    showOnHomepage: true,
  },

  {
    id: "training-management",
    title: "Training Management Software",
    shortTitle: "Training Software",
    description:
      "A comprehensive platform for planning, delivering and tracking training programmes — from employee onboarding to professional certification management.",
    fullDescription:
      "A comprehensive platform for planning, delivering and tracking training programmes — from employee onboarding to professional certification management.",
    icon: BookOpen,
    href: "/products-services/training-management-software",
    image: "/assets/services/training.jpg",
    features: [
      "Course & programme management",
      "Participant registration & attendance",
      "Online assessment & evaluation",
      "Certification tracking",
      "Training analytics & reporting",
    ],
    cta: "Explore Training Software",
    active: true,
    order: 2,
    showInNav: true,
    showInFooter: true,
    showOnHomepage: true,
  },

  {
    id: "mobile-app",
    title: "Mobile Application Development",
    shortTitle: "Mobile Apps",
    description:
      "Custom Android, iOS and cross-platform mobile applications designed for real-world business operations.",
    fullDescription:
      "Custom Android, iOS and cross-platform mobile applications designed for real-world business operations.",
    icon: Smartphone,
    href: "/products-services/mobile-application-development",
    image: "/assets/services/mobile-app.jpg",
    features: [
      "Android & iOS development",
      "Cross-platform solutions",
      "Enterprise mobile workflow",
      "Healthcare & field data apps",
      "Secure API integration",
    ],
    cta: "Explore Mobile Development",
    active: true,
    order: 3,
    showInNav: true,
    showInFooter: true,
    showOnHomepage: true,
  },

  {
    id: "mobile-game",
    title: "Mobile Game Development",
    shortTitle: "Game Development",
    description:
      "Interactive digital experiences built for mobile-first engagement — including educational games, awareness-building games and gamified learning.",
    fullDescription:
      "Interactive digital experiences built for mobile-first engagement — including educational games, awareness-building games and gamified learning.",
    icon: Gamepad2,
    href: "/products-services/mobile-game-development",
    image: "/assets/services/mobile-game.jpg",
    features: [
      "Educational & awareness games",
      "Gamified learning experiences",
      "Mobile-first engagement",
      "Performance-optimised builds",
      "Android & iOS deployment",
    ],
    cta: "Explore Game Development",
    active: true,
    order: 4,
    showInNav: true,
    showInFooter: true,
    showOnHomepage: true,
  },

  {
    id: "seo",
    title: "Search Engine Optimization",
    shortTitle: "SEO Services",
    description:
      "Technical SEO, content optimisation and search visibility strategies that improve your organisation's digital presence.",
    fullDescription:
      "Technical SEO, content optimisation and search visibility strategies that improve your organisation's digital presence.",
    icon: Search,
    href: "/products-services/search-engine-optimization",
    image: "/assets/services/seo.jpg",
    features: [
      "Technical SEO audit & fixes",
      "Content optimisation",
      "Metadata & structured data",
      "Performance optimisation",
      "Analytics & reporting",
    ],
    cta: "Explore SEO Services",
    active: true,
    order: 5,
    showInNav: true,
    showInFooter: true,
    showOnHomepage: true,
  },

  {
    id: "it-training",
    title: "IT Based Training",
    shortTitle: "IT Training",
    description:
      "Practical IT training, software use training, ERP/LMS training and digital skills development for professionals and organisations.",
    fullDescription:
      "Practical IT training, software use training, ERP/LMS training and digital skills development for professionals and organisations.",
    icon: GraduationCap,
    href: "/products-services/it-based-training",
    image: "/assets/services/it-training.jpg",
    features: [
      "Practical IT & software training",
      "ERP & LMS user onboarding",
      "Digital skills development",
      "Professional capacity building",
      "Customised training programmes",
    ],
    cta: "Explore IT Training",
    active: true,
    order: 6,
    showInNav: true,
    showInFooter: true,
    showOnHomepage: true,
  },
]

export function getActiveServices(): Service[] {
  return services
    .filter((service) => service.active)
    .sort((a, b) => a.order - b.order)
}

export function getNavServices(): Service[] {
  return services
    .filter((service) => service.active && service.showInNav)
    .sort((a, b) => a.order - b.order)
}

export function getFooterServices(): Service[] {
  return services
    .filter((service) => service.active && service.showInFooter)
    .sort((a, b) => a.order - b.order)
}

export function getHomepageServices(): Service[] {
  return services
    .filter((service) => service.active && service.showOnHomepage)
    .sort((a, b) => a.order - b.order)
}

export function getServiceById(id: string): Service | undefined {
  return services.find((service) => service.id === id)
}

export function getServiceByHref(href: string): Service | undefined {
  return services.find((service) => service.href === href)
}

export default services