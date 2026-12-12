// Runs after `npm run build`: fails the build if the export is unsafe or incomplete.
//  - every JSON-LD block parses and contains no raw "<" (lib/json-ld.ts escapes it, so "</script>" can't break out)
//  - every page carries a script policy that lists each of its inline scripts by hash, with no 'unsafe-inline'
//  - the files nginx relies on exist
import { readdirSync, readFileSync, statSync, existsSync } from "node:fs";
import { join } from "node:path";
import { CSP_MARK, inlineScriptHashes } from "./csp-lib.mjs";

const out = "out";
const problems = [];

function htmlFiles(dir) {
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) return name === "_next" ? [] : htmlFiles(p);
    return name.endsWith(".html") ? [p] : [];
  });
}

let blocks = 0;
for (const file of htmlFiles(out)) {
  const html = readFileSync(file, "utf8");
  const policy = html.match(new RegExp(`<meta ${CSP_MARK} content="([^"]*)"`))?.[1];
  if (!policy) problems.push(`${file}: no script policy`);
  else {
    if (policy.includes("unsafe-inline") || policy.includes("unsafe-eval")) problems.push(`${file}: policy allows unsafe scripts`);
    for (const h of inlineScriptHashes(html)) if (!policy.includes(h)) problems.push(`${file}: inline script ${h} not in policy`);
  }
  for (const [, json] of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    blocks++;
    if (json.includes("<")) problems.push(`${file}: JSON-LD contains a raw "<"`);
    try {
      JSON.parse(json);
    } catch {
      problems.push(`${file}: JSON-LD is not valid JSON`);
    }
  }
}

for (const f of ["index.html", "404.html", "50x.html", "sitemap.xml", "robots.txt"]) {
  if (!existsSync(join(out, f))) problems.push(`missing ${f}`);
}

if (problems.length) {
  console.error("check-output:\n  " + problems.join("\n  "));
  process.exit(1);
}
console.log(`check-output: ${blocks} JSON-LD blocks valid, every page has a hash-only script policy, nginx files present`);
