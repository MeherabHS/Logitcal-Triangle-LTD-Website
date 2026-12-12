// Runs after `npm run build`. Gives every exported page a strict script policy: a
// <meta http-equiv="Content-Security-Policy"> that allows the page's own inline scripts by their SHA-256
// hash (Next's page payloads and the brand-reveal snippet) and nothing else inline. An injected
// <script> or onclick= attribute has no matching hash, so the browser refuses to run it.
//
// Browsers enforce this tag AND nginx's header (deploy/nginx/logicaltriangle-headers.conf); a script must
// pass both, so this per-page list is what decides. A static export has no server to stamp nonces, and all
// pages' hashes together (200+) would bloat every response header, hence one small list per page.
import { readdirSync, readFileSync, writeFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { CSP_MARK as MARK, inlineScriptHashes } from "./csp-lib.mjs";

const out = "out";
// Cloudflare Turnstile (contact form spam check) loads its script from here, but only when the build has a site key
const TURNSTILE = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ? "https://challenges.cloudflare.com" : "";

function htmlFiles(dir) {
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) return name === "_next" ? [] : htmlFiles(p);
    return name.endsWith(".html") ? [p] : [];
  });
}

let pages = 0;
let total = 0;
for (const file of htmlFiles(out)) {
  let html = readFileSync(file, "utf8");
  if (html.includes(MARK)) continue; // a page with its own policy (public/50x.html) keeps it
  const hashes = inlineScriptHashes(html);
  const policy = [
    `script-src 'self' ${TURNSTILE} ${hashes.join(" ")}`.replace(/\s+/g, " ").trim(),
    "script-src-attr 'none'",
    "object-src 'none'",
    "base-uri 'self'",
  ].join("; ");
  const meta = `<meta ${MARK} content="${policy}"/>`;
  // Straight after the charset, before any script can be parsed
  const anchor = html.match(/<meta charSet="utf-8"\/>|<meta charset="utf-8">/i);
  if (!anchor) throw new Error(`csp-hashes: no charset meta in ${file}`);
  html = html.replace(anchor[0], anchor[0] + meta);
  writeFileSync(file, html);
  pages++;
  total += hashes.length;
}
console.log(`csp-hashes: strict script policy on ${pages} pages (${total} inline scripts allowed by hash)`);
