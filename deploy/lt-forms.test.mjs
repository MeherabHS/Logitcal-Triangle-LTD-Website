// Self-check for deploy/lt-forms.js (run: node deploy/lt-forms.test.mjs).
// The file is written for nginx njs (export default); here it is loaded with that one line swapped.
import fs from "node:fs";
import vm from "node:vm";
import assert from "node:assert/strict";

const read = (p) => fs.readFileSync(new URL(p, import.meta.url), "utf8");
const src = read("./lt-forms.js").replace("export default", "module.exports =");
const mod = { exports: {} };
const logged = [];
// ngx.fetch is swapped per test: by default any network call is a test failure
const ngx = { log: (_, m) => logged.push(m), ERR: 0, fetch: () => assert.fail("unexpected network call") };
vm.runInNewContext(src, { module: mod, ngx });
const { validate, handle, FORMS } = mod.exports;
const C = FORMS.contact;

// ── Field validation ──
const ok = {
  fullName: "Amina Rahman",
  organisation: "Test NGO",
  email: "amina@example.org",
  phone: "+880 1700 000000",
  serviceInterest: "Complete ERP Software",
  budget: "Not sure yet",
  message: "We need payroll and inventory for three branches.",
};
assert.ok(validate(C, ok).fields, "valid message passes");
assert.ok(validate(C, { ...ok, phone: "", organisation: "", serviceInterest: "", budget: "" }).fields, "optional fields may be empty");
assert.match(validate(C, { ...ok, email: "nope" }).error, /email/);
assert.match(validate(C, { ...ok, phone: "call me" }).error, /phone/);
assert.match(validate(C, { ...ok, message: "hi" }).error, /more/);
assert.match(validate(C, { ...ok, fullName: "" }).error, /name/);
assert.equal(validate(C, { ...ok, fullName: "A\r\nBcc: x@y.z" }).fields.fullName, "A Bcc: x@y.z", "line breaks stripped");
assert.equal(validate(C, { ...ok, fullName: 42 }).error, "Invalid request.");
assert.equal(validate(C, { ...ok, message: ["x"] }).error, "Invalid request.", "arrays rejected");
assert.match(validate(C, { ...ok, message: "x".repeat(3001) }).error, /shorten/);
assert.match(validate(C, { ...ok, serviceInterest: "Buy cheap pills" }).error, /list/, "dropdowns only take their options");
assert.match(validate(C, { ...ok, budget: "<script>" }).error, /list/);
assert.match(validate(C, { ...ok, message: "See http://a.x http://b.x www.c.x https://d.x for details" }).error, /no more than 3 links/, "link-stuffed spam refused");
assert.ok(validate(C, { ...ok, message: "Our site is https://example.org and the old one www.example.net" }).fields, "a couple of links is fine");
assert.match(validate(C, { ...ok, fullName: "Cheap SEO http://spam.example" }).error, /without links/);
assert.match(validate(C, { ...ok, organisation: "www.spam.example" }).error, /without links/);
assert.equal(validate(C, JSON.parse('{"__proto__":{"x":1},"fullName":"Amina","email":"a@b.co","message":"Hello there, a long enough message."}')).fields.x, undefined, "extra keys ignored");

// ── The dropdowns must match what the form offers ──
const services = [...read("../lib/site-data/services.ts").matchAll(/^ {4}title: "([^"]+)"/gm)].map((m) => m[1]);
assert.deepEqual([...C.choices.serviceInterest], [...services, "Something else"], "service options match lib/site-data/services.ts");
const budgetsSrc = read("../components/contact/ContactForm.tsx").match(/const budgets = \[([^\]]+)\]/)[1];
const budgets = [...budgetsSrc.matchAll(/"([^"]+)"/g)].map((m) => m[1]);
assert.deepEqual([...C.choices.budget], budgets, "budget options match ContactForm.tsx");

// ── Request checks, with a stand-in for nginx's request object ──
function request({ method = "POST", origin = "https://logicaltriangle.co", site = "same-origin", type = "application/json", body = ok, vars = {} } = {}) {
  const r = {
    method,
    headersIn: { Origin: origin, "Sec-Fetch-Site": site, "Content-Type": type },
    headersOut: {},
    requestText: typeof body === "string" ? body : JSON.stringify(body),
    variables: vars, // no Brevo key: a valid message stops at "not set up", before emailing
    return(code, text) {
      this.code = code;
      this.json = JSON.parse(text);
    },
  };
  return r;
}
async function status(opts) {
  const r = request(opts);
  await handle(r, C);
  return r.code;
}
assert.equal(await status({ method: "GET" }), 405);
assert.equal(await status({ origin: null }), 403, "missing Origin");
assert.equal(await status({ origin: "https://evil.example" }), 403, "foreign Origin");
assert.equal(await status({ site: "cross-site" }), 403, "cross-site fetch");
assert.equal(await status({ type: "text/plain" }), 415, "form-encoded or plain text rejected");
assert.equal(await status({ body: "{not json" }), 400);
assert.equal(await status({ body: [1, 2] }), 400);
assert.equal(await status({ body: { ...ok, website: "spam.example" } }), 200, "honeypot gets a fake success");
assert.equal(await status({ body: { ...ok, email: "x" } }), 400);
assert.equal(await status({ site: null }), 503, "valid message without keys: not set up (older browsers send no Sec-Fetch-Site)");
const r = request();
await handle(r, C);
assert.equal(r.headersOut["Cache-Control"], "no-store");
assert.equal(r.headersOut["X-Content-Type-Options"], "nosniff");

// ── The email escapes HTML (emailHtml is internal, so check that every cell goes through esc()) ──
assert.match(read("./lt-forms.js"), /esc\(f\[r\[1\]\] \|\| '\(not provided\)'\)/, "every email cell goes through esc()");

// ── Turnstile ("I'm human" check), on when a secret is set ──
const human = { lt_turnstile_secret: "0x4AAAAAAAtestsecret" };
const withToken = { ...ok, "cf-turnstile-response": "token-from-widget" };
let asked = null;
const cloudflare = (answer) => async (url, opts) => {
  asked = { url, body: opts.body };
  if (answer === "down") throw new Error("connect timeout");
  return { ok: true, json: async () => ({ success: answer === "yes" }) };
};
assert.equal(await status({ vars: human }), 400, "secret set: a message without a token is refused");
ngx.fetch = cloudflare("no");
assert.equal(await status({ vars: human, body: withToken }), 400, "a token Cloudflare rejects is refused");
assert.match(asked.url, /challenges\.cloudflare\.com\/turnstile\/v0\/siteverify$/);
assert.match(asked.body, /secret=0x4AAAAAAAtestsecret&response=token-from-widget/);
ngx.fetch = cloudflare("down");
assert.equal(await status({ vars: human, body: withToken }), 400, "Cloudflare unreachable: refused (fail closed)");
ngx.fetch = cloudflare("yes");
assert.equal(await status({ vars: human, body: withToken }), 503, "a genuine token passes on to the email step");
assert.equal(await status({ vars: human, body: { ...withToken, "cf-turnstile-response": "x".repeat(2049) } }), 400, "oversized token refused");
ngx.fetch = () => assert.fail("unexpected network call");
assert.equal(await status({ vars: { lt_turnstile_secret: "" } }), 503, "empty secret: check is off");

console.log("lt-forms: all checks passed");
