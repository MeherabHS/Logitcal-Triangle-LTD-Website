// Shared by csp-hashes.mjs (writes each page's policy) and check-output.mjs (verifies it).
import { createHash } from "node:crypto";

const INLINE_SCRIPT = /<script(?![^>]*\bsrc=)([^>]*)>([\s\S]*?)<\/script>/g;
const TYPE_ATTR = /\btype="([^"]*)"/;
const RUNNABLE_TYPE = /^(?:(?:text|application)\/(?:javascript|ecmascript)|module)$/;

/** Hashes of the inline scripts a browser would execute. JSON-LD and other data blocks are never run, so they need none. */
export function inlineScriptHashes(html) {
  const hashes = new Set();
  for (const [, attrs, body] of html.matchAll(INLINE_SCRIPT)) {
    const type = attrs.match(TYPE_ATTR)?.[1];
    if (type && !RUNNABLE_TYPE.test(type)) continue;
    hashes.add(`'sha256-${createHash("sha256").update(body, "utf8").digest("base64")}'`);
  }
  return [...hashes];
}

export const CSP_MARK = 'http-equiv="Content-Security-Policy"';
