import StatsCounter from "./StatsCounter";

/* ============================================================
   STATS BAR — Wrapper using reusable StatsCounter component
   Uses global stats data from /lib/site-data/stats.ts automatically
   ============================================================ */

export default function StatsBar() {
  // StatsCounter now uses global stats by default when no stats prop is provided
  return <StatsCounter animate={true} />;
}
