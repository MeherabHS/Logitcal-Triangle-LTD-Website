/**
 * Logical Triangle Ltd — Global Stats Data
 * 
 * This file contains all statistics used across the website.
 * Update values here to change them globally on Homepage and Portfolio page.
 * 
 * @file /lib/site-data/stats.ts
 */

import type { LucideIcon } from "lucide-react";
import { Layers, Clock, Globe, Building2, Users } from "lucide-react";

/* ============================================================
   STAT INTERFACE
   ============================================================ */

export interface Stat {
  /** Unique identifier */
  id: string;
  
  /** Numeric value (as string for display flexibility) */
  value: string;
  
  /** Suffix after the value (e.g., "+", "K+") */
  suffix: string;
  
  /** Short label */
  label: string;
  
  /** Longer description for tooltips or expanded views */
  description: string;
  
  /** Icon component */
  icon: LucideIcon;
  
  /** Display order (lower = first) */
  order: number;
  
  /** Whether to show on homepage */
  showOnHomepage: boolean;
  
  /** Whether to show on portfolio page */
  showOnPortfolio: boolean;
}

/* ============================================================
   STATS DATA — Aligned with Logical Triangle Ltd Profile
   ============================================================ */

export const stats: Stat[] = [
  {
    id: "modules",
    value: "7",
    suffix: "+",
    label: "Core Modules",
    description: "HRM, Payroll, Finance, Purchase, Inventory, Production, Sales",
    icon: Layers,
    order: 1,
    showOnHomepage: true,
    showOnPortfolio: true,
  },
  {
    id: "experience",
    value: "12",
    suffix: "+",
    label: "Years Experience",
    description: "Delivering enterprise software since 2013",
    icon: Clock,
    order: 2,
    showOnHomepage: true,
    showOnPortfolio: true,
  },
  {
    id: "presence",
    value: "2",
    suffix: "",
    label: "Global Offices",
    description: "Operational presence in Bangladesh and United Kingdom",
    icon: Globe,
    order: 3,
    showOnHomepage: true,
    showOnPortfolio: true,
  },
  {
    id: "industries",
    value: "7",
    suffix: "",
    label: "Industry Verticals",
    description: "Government, Healthcare, Education, Apparel, NGO, Finance, Corporate",
    icon: Building2,
    order: 4,
    showOnHomepage: true,
    showOnPortfolio: true,
  },
  {
    id: "clients",
    value: "50",
    suffix: "+",
    label: "Clients Served",
    description: "Government, corporate and healthcare client experience",
    icon: Users,
    order: 5,
    showOnHomepage: true,
    showOnPortfolio: true,
  },
];

/* ============================================================
   HELPER FUNCTIONS
   ============================================================ */

/**
 * Get stats for homepage display
 */
export function getHomepageStats(): Stat[] {
  return stats
    .filter((stat) => stat.showOnHomepage)
    .sort((a, b) => a.order - b.order);
}

/**
 * Get stats for portfolio page display
 */
export function getPortfolioStats(): Stat[] {
  return stats
    .filter((stat) => stat.showOnPortfolio)
    .sort((a, b) => a.order - b.order);
}

/**
 * Get a specific stat by ID
 */
export function getStatById(id: string): Stat | undefined {
  return stats.find((stat) => stat.id === id);
}

/**
 * Format stat value with suffix for display
 */
export function formatStatValue(stat: Stat): string {
  return `${stat.value}${stat.suffix}`;
}

/* ============================================================
   COMPACT STATS FORMAT (for StatsCounter component)
   ============================================================ */

export interface CompactStat {
  value: string;
  label: string;
}

/**
 * Get stats in compact format for StatsCounter component
 */
export function getCompactStats(): CompactStat[] {
  return stats
    .filter((stat) => stat.showOnHomepage)
    .sort((a, b) => a.order - b.order)
    .map((stat) => ({
      value: `${stat.value}${stat.suffix}`,
      label: stat.label,
    }));
}

export default stats;
