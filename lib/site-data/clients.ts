/**
 * Logical Triangle Ltd — Global Client/Partner Data
 * 
 * This file contains all client and partner data used across the website.
 * Add new clients here to display them on Homepage and Portfolio page automatically.
 * 
 * @file /lib/site-data/clients.ts
 */

/* ============================================================
   CLIENT INTERFACE
   ============================================================ */

export interface Client {
  /** Unique identifier */
  id: string;
  
  /** Full client/partner name */
  name: string;
  
  /** Short name for compact displays */
  shortName: string;
  
  /** Industry sector */
  sector: "Government" | "Healthcare" | "Education" | "Corporate" | "NGO" | "Apparel" | "Finance" | "Technology";
  
  /** Logo image path (optional - uses fallback if not provided) */
  logo?: string;
  
  /** Fallback initials when logo is not available */
  fallback: string;
  
  /** Background color for fallback badge */
  fallbackColor: string;
  
  /** Whether client is actively displayed */
  active: boolean;
  
  /** Display priority (lower = higher priority) */
  priority: number;
  
  /** Brief description of engagement */
  description?: string;
  
  /** Project type */
  projectType?: string;
}

/* ============================================================
   CLIENT DATA
   ============================================================ */

export const clients: Client[] = [
  {
    id: "ict",
    name: "ICT Division",
    shortName: "ICT Division",
    sector: "Government",
    logo: "/assets/clients/ict.png",
    fallback: "ICT",
    fallbackColor: "#0056B3",
    active: true,
    priority: 1,
    description: "Government digital transformation initiatives",
    projectType: "Enterprise Solutions",
  },

  {
    id: "dghs",
    name: "Directorate General of Health Services",
    shortName: "DGHS",
    sector: "Healthcare",
    logo: "/assets/clients/dghs.png",
    fallback: "DGHS",
    fallbackColor: "#1E88E5",
    active: true,
    priority: 2,
    description: "Healthcare and medical information systems",
    projectType: "Healthcare IT",
  },

  {
    id: "bsmmu",
    name: "Bangladesh Medical University",
    shortName: "BMU",
    sector: "Healthcare",
    logo: "/assets/clients/bmu.png",
    fallback: "BMU",
    fallbackColor: "#1565C0",
    active: true,
    priority: 3,
    description: "Medical education and digital systems",
    projectType: "Healthcare Platform",
  },

  {
    id: "fpa",
    name: "Family Planning Association of Bangladesh",
    shortName: "FPAB",
    sector: "Healthcare",
    logo: "/assets/clients/fpa.png",
    fallback: "FPAB",
    fallbackColor: "#00897B",
    active: true,
    priority: 4,
    description: "Public health and service systems",
    projectType: "Healthcare Management",
  },

  {
    id: "lged",
    name: "Local Government Engineering Department",
    shortName: "LGED",
    sector: "Government",
    logo: "/assets/clients/lged.png",
    fallback: "LGED",
    fallbackColor: "#3949AB",
    active: true,
    priority: 5,
    description: "Infrastructure and government management systems",
    projectType: "Government Solutions",
  },

  {
    id: "dae",
    name: "Department of Agricultural Extension",
    shortName: "DAE",
    sector: "Government",
    logo: "/assets/clients/dae.png",
    fallback: "DAE",
    fallbackColor: "#2E7D32",
    active: true,
    priority: 6,
    description: "Agriculture and extension management systems",
    projectType: "Government ERP",
  },

  {
    id: "dss",
    name: "Department of Social Services",
    shortName: "DSS",
    sector: "Government",
    logo: "/assets/clients/dss.png",
    fallback: "DSS",
    fallbackColor: "#6A1B9A",
    active: true,
    priority: 7,
    description: "Social welfare information systems",
    projectType: "MIS Platform",
  },

  {
    id: "dam",
    name: "Dhaka Ahsania Mission",
    shortName: "DAM",
    sector: "NGO",
    logo: "/assets/clients/dam.png",
    fallback: "DAM",
    fallbackColor: "#00838F",
    active: true,
    priority: 8,
    description: "NGO and beneficiary management solutions",
    projectType: "NGO Platform",
  },

  {
    id: "ifad",
    name: "IFAD",
    shortName: "IFAD",
    sector: "NGO",
    logo: "/assets/clients/ifad.png",
    fallback: "IFAD",
    fallbackColor: "#43A047",
    active: true,
    priority: 9,
    description: "International development programme systems",
    projectType: "Programme Management",
  },

  {
    id: "savethechildren",
    name: "Save the Children",
    shortName: "Save the Children",
    sector: "NGO",
    logo: "/assets/clients/savethechildren.png",
    fallback: "SC",
    fallbackColor: "#E53935",
    active: true,
    priority: 10,
    description: "Child-focused programme management systems",
    projectType: "NGO Solutions",
  },

  {
    id: "uga",
    name: "University of Georgia",
    shortName: "UGA",
    sector: "Education",
    logo: "/assets/clients/uga.png",
    fallback: "UGA",
    fallbackColor: "#BA0C2F",
    active: true,
    priority: 11,
    description: "Academic and research collaboration systems",
    projectType: "Education Platform",
  },

  {
    id: "monash",
    name: "Monash University",
    shortName: "Monash",
    sector: "Education",
    logo: "/assets/clients/monash.jpg",
    fallback: "MU",
    fallbackColor: "#0D47A1",
    active: true,
    priority: 12,
    description: "Research and innovation partnerships",
    projectType: "Research Systems",
  },

  {
    id: "greenhill",
    name: "Greenhill",
    shortName: "Greenhill",
    sector: "Corporate",
    logo: "/assets/clients/greenhill.png",
    fallback: "GH",
    fallbackColor: "#2A7F62",
    active: true,
    priority: 13,
    description: "Corporate services and digital operations",
    projectType: "Business Solutions",
  },

  {
    id: "prantik",
    name: "Prantik",
    shortName: "Prantik",
    sector: "Corporate",
    logo: "/assets/clients/prantik.jpeg",
    fallback: "PR",
    fallbackColor: "#7B4DFF",
    active: true,
    priority: 14,
    description: "Business process and service support",
    projectType: "Corporate Solutions",
  },

  {
    id: "globe",
    name: "Globe",
    shortName: "Globe",
    sector: "Corporate",
    logo: "/assets/clients/globe.jpeg",
    fallback: "GL",
    fallbackColor: "#0F6CBD",
    active: true,
    priority: 15,
    description: "Brand and enterprise technology support",
    projectType: "Digital Services",
  },

  {
    id: "ast",
    name: "AST",
    shortName: "AST",
    sector: "Technology",
    logo: "/assets/clients/ast.jpeg",
    fallback: "AST",
    fallbackColor: "#0056B3",
    active: true,
    priority: 16,
    description: "Technology and software delivery",
    projectType: "Technology Services",
  },

  {
    id: "ispahani",
    name: "Ispahani Islamia Eye Institute and Hospital",
    shortName: "Ispahani Eye Hospital",
    sector: "Healthcare",
    logo: "/assets/clients/ispahani.jpeg",
    fallback: "IS",
    fallbackColor: "#00695C",
    active: true,
    priority: 17,
    description: "Eye hospital systems",
    projectType: "Healthcare Systems",
  },

  {
    id: "boesl",
    name: "BOESL",
    shortName: "BOESL",
    sector: "Government",
    logo: "/assets/clients/boesl.jpeg",
    fallback: "BO",
    fallbackColor: "#3949AB",
    active: true,
    priority: 18,
    description: "Public sector service and recruitment systems",
    projectType: "Government Solutions",
  },

  {
    id: "usaid",
    name: "USAID",
    shortName: "USAID",
    sector: "NGO",
    logo: "/assets/clients/usaid.png",
    fallback: "US",
    fallbackColor: "#1565C0",
    active: true,
    priority: 19,
    description: "Development programme support systems",
    projectType: "Programme Management",
  },

  {
    id: "metlife",
    name: "MetLife",
    shortName: "MetLife",
    sector: "Finance",
    logo: "/assets/clients/metlife.jpeg",
    fallback: "ML",
    fallbackColor: "#00838F",
    active: true,
    priority: 20,
    description: "Insurance and financial service operations",
    projectType: "Financial Solutions",
  },

  {
    id: "drra",
    name: "DRRA",
    shortName: "DRRA",
    sector: "NGO",
    logo: "/assets/clients/drra.jpeg",
    fallback: "DR",
    fallbackColor: "#E65100",
    active: true,
    priority: 21,
    description: "Disaster relief and rehabilitation systems",
    projectType: "NGO Platform",
  },
];

/* ============================================================
   HELPER FUNCTIONS
   ============================================================ */

/**
 * Get all active clients sorted by priority
 */
export function getActiveClients(): Client[] {
  return clients
    .filter((client) => client.active)
    .sort((a, b) => a.priority - b.priority);
}

/**
 * Get clients by sector
 */
export function getClientsBySector(sector: Client["sector"]): Client[] {
  return clients
    .filter((client) => client.active && client.sector === sector)
    .sort((a, b) => a.priority - b.priority);
}

/**
 * Get clients for marquee display (top priority clients)
 */
export function getMarqueeClients(limit: number = 10): Client[] {
  return getActiveClients().slice(0, limit);
}

/**
 * Get unique sectors from active clients
 */
export function getClientSectors(): Client["sector"][] {
  const sectors = new Set(
    clients.filter((c) => c.active).map((c) => c.sector)
  );
  return Array.from(sectors);
}

/* ============================================================
   SECTOR METADATA
   ============================================================ */

export const sectorInfo: Record<Client["sector"], { label: string; description: string }> = {
  Government: {
    label: "Government",
    description: "Digital government and public sector solutions",
  },
  Healthcare: {
    label: "Healthcare",
    description: "Telemedicine and health information systems",
  },
  Education: {
    label: "Education",
    description: "Learning management and academic systems",
  },
  Corporate: {
    label: "Corporate",
    description: "Enterprise software and business solutions",
  },
  NGO: {
    label: "NGO",
    description: "Non-profit and development sector solutions",
  },
  Apparel: {
    label: "Apparel & RMG",
    description: "Garment manufacturing and textile industry solutions",
  },
  Finance: {
    label: "Finance & Banking",
    description: "Financial services and banking solutions",
  },
  Technology: {
    label: "Technology",
    description: "Telecom and technology sector solutions",
  },
};

export default clients;
