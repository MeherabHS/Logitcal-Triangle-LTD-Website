/**
 * Logical Triangle Ltd — Global Site Data Index
 * 
 * Central export point for all site data.
 * Import from this file to access any global data.
 * 
 * @file /lib/site-data/index.ts
 * 
 * @example
 * import { brand, assets, contact, offices } from "@/lib/site-data";
 * import { getActiveClients, getMarqueeClients } from "@/lib/site-data";
 * import { getHomepageStats, getCompactStats } from "@/lib/site-data";
 * import { getNavServices, getHomepageServices } from "@/lib/site-data";
 */

// Brand data
export {
  brand,
  assets,
  colors,
  contact,
  offices,
  social,
  certifications,
  siteData,
  type Office,
} from "./brand";

// Client data
export {
  clients,
  getActiveClients,
  getClientsBySector,
  getMarqueeClients,
  getClientSectors,
  sectorInfo,
  type Client,
} from "./clients";

// Stats data
export {
  stats,
  getHomepageStats,
  getPortfolioStats,
  getStatById,
  formatStatValue,
  getCompactStats,
  type Stat,
  type CompactStat,
} from "./stats";

// Services data
export {
  services,
  getActiveServices,
  getNavServices,
  getFooterServices,
  getHomepageServices,
  getServiceById,
  getServiceByHref,
  type Service,
} from "./services";
