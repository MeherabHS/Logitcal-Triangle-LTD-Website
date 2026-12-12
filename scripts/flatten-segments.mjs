// Next 16's static export writes per-segment prefetch payloads as nested folders
// (about-us/__next.about-us/__PAGE__.txt), but the browser requests them flat
// (about-us/__next.about-us.__PAGE__.txt). Without the flat copies every client-side
// navigation 404s and falls back to a full page load. Runs after `npm run build`.
import { readdirSync, statSync, copyFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const out = "out";
const made = [];

function flatten(segDir, parent, prefix) {
  for (const name of readdirSync(segDir)) {
    const p = join(segDir, name);
    const flat = `${prefix}.${name}`;
    if (statSync(p).isDirectory()) flatten(p, parent, flat);
    else {
      copyFileSync(p, join(parent, flat));
      made.push(join(parent, flat));
    }
  }
}

function walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (!statSync(p).isDirectory()) continue;
    if (name.startsWith("__next.")) flatten(p, dir, name);
    else if (name !== "_next") walk(p);
  }
}

walk(out);
if (!made.every((f) => existsSync(f))) throw new Error("flatten-segments: a copy is missing");
if (!existsSync(join(out, "about-us", "__next.about-us.__PAGE__.txt")))
  throw new Error("flatten-segments: Next changed its export layout; check this script");
console.log(`flatten-segments: ${made.length} prefetch files copied to flat names`);
