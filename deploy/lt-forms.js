/**
 * Logical Triangle contact form -> Brevo email, run by nginx itself (njs): no Node.js, no extra process.
 * deploy/nginx/logicaltriangle.conf sends POST /api/contact here. The Brevo key and addresses come from
 * lt-form-keys.conf (nginx variables), so they never reach the browser. Installed as /etc/nginx/njs/lt-forms.js.
 * Written for njs 0.8: ES5-style syntax plus async/await.
 *
 * Safety: anything that goes wrong here only affects the form URL; every path answers with JSON.
 *  - Only same-site JSON POSTs: Origin must be this site, Sec-Fetch-Site (when sent) must be same-origin,
 *    Content-Type must be JSON. nginx caps the body at 16 KB and rate-limits per IP.
 *  - Every field is a string with a length limit; single-line fields lose line breaks and control characters
 *    (no header injection); the two dropdowns only accept the exact options the form offers.
 *  - Only known fields are read, so extra keys (including __proto__) are ignored.
 *  - Everything shown in the email is HTML-escaped; the Brevo key never leaves nginx.
 *  - Bots that fill the hidden honeypot field get a fake success; messages stuffed with links are refused.
 *  - When a Cloudflare Turnstile secret is set (lt-form-keys.conf), every message needs a valid "I'm human"
 *    token, checked with Cloudflare before anything is emailed. If Cloudflare can't be reached, the message is
 *    refused (fail closed).
 * Field names and dropdown options match components/contact/ContactForm.tsx and lib/site-data/services.ts
 * (deploy/lt-forms.test.mjs fails if they drift apart).
 */

var SITES = ['https://logicaltriangle.co', 'https://www.logicaltriangle.co']
var EMAIL = /^[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?(?:\.[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?)+$/
var FAILED = 'Your message did not send. Please try again, or email info@logicaltriangle.co.'
var NOT_SET_UP = 'The form is not set up yet. Please email info@logicaltriangle.co.'
var HUMAN = 'Please complete the check that you are human, then send again.'
var TURNSTILE_VERIFY = 'https://challenges.cloudflare.com/turnstile/v0/siteverify'
var MAX_LINKS = 3

var FORMS = {
  contact: {
    limits: { fullName: 100, organisation: 150, email: 150, phone: 40, serviceInterest: 120, budget: 120, message: 3000 },
    multiLine: { message: true },
    required: {
      fullName: 'Write your name.',
      email: 'Write your email address.',
      message: 'Tell us a little about your project.',
    },
    honeypots: ['website'],
    // Dropdown values: empty, or exactly one of these
    choices: {
      serviceInterest: [
        'Complete ERP Software',
        'Training Management Software',
        'Mobile Application Development',
        'Mobile Game Development',
        'Search Engine Optimization',
        'IT Based Training',
        'Something else',
      ],
      budget: ['Under $5,000', '$5,000 – $15,000', '$15,000 – $50,000', '$50,000 – $100,000', 'Over $100,000', 'Not sure yet'],
    },
    check: function (f) {
      if (f.fullName.length < 2) return 'Write your name.'
      if (/https?:|www\./i.test(f.fullName + ' ' + f.organisation)) return 'Write your name and organisation without links.'
      if ((f.message.match(/https?:\/\/|www\./gi) || []).length > MAX_LINKS) return 'Please include no more than ' + MAX_LINKS + ' links.'
      if (!EMAIL.test(f.email)) return 'Write a valid email address.'
      if (f.phone && !/^[0-9+()\-.\s]{6,40}$/.test(f.phone)) return 'Write a valid phone number, or leave it empty.'
      if (f.message.length < 10) return 'Tell us a little more (at least 10 characters).'
      return null
    },
    subject: function (f) { return '[Website] ' + (f.serviceInterest || 'Project enquiry') + ': ' + f.fullName + (f.organisation ? ', ' + f.organisation : '') },
    rows: [['Name', 'fullName'], ['Email', 'email'], ['Phone', 'phone'], ['Organisation', 'organisation'], ['Service', 'serviceInterest'], ['Budget', 'budget'], ['Message', 'message']],
    replyTo: function (f) { return { email: f.email, name: f.fullName } },
  },
}

/** Single-line text: control characters become spaces, runs of spaces collapse. */
function oneLine(s) {
  return s.replace(/[\u0000-\u001F\u007F\u2028\u2029]+/g, ' ').replace(/\s{2,}/g, ' ').trim()
}
/** Multi-line text keeps its line breaks; other control characters go. */
function multiLine(s) {
  return s.replace(/\r\n?/g, '\n').replace(/[\u0000-\u0008\u000B-\u001F\u007F]/g, '').trim()
}
function esc(s) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;')
}

function validate(form, data) {
  var f = {}
  var keys = Object.keys(form.limits)
  for (var i = 0; i < keys.length; i++) {
    var k = keys[i]
    var raw = data[k]
    if (raw !== undefined && raw !== null && typeof raw !== 'string') return { error: 'Invalid request.' }
    var v = typeof raw === 'string' ? (form.multiLine[k] ? multiLine(raw) : oneLine(raw)) : ''
    if (v.length > form.limits[k]) return { error: 'Please shorten the ' + k + ' field.' }
    f[k] = v
  }
  var picks = Object.keys(form.choices || {})
  for (var c = 0; c < picks.length; c++) {
    var v = f[picks[c]]
    if (v && form.choices[picks[c]].indexOf(v) === -1) return { error: 'Choose an option from the list.' }
  }
  var req = Object.keys(form.required)
  for (var j = 0; j < req.length; j++) if (!f[req[j]]) return { error: form.required[req[j]] }
  var problem = form.check(f, data)
  return problem ? { error: problem } : { fields: f }
}

function emailText(form, f) {
  return form.rows.map(function (r) { return r[0] + ': ' + (f[r[1]] || '(not provided)') }).join('\n')
}
function emailHtml(form, f) {
  return (
    '<table style="border-collapse:collapse;font-family:system-ui,sans-serif;font-size:14px;">' +
    form.rows.map(function (r) {
      return '<tr><td style="padding:8px 16px 8px 0;vertical-align:top;color:#46556a;">' + r[0] + '</td><td style="padding:8px 0;white-space:pre-wrap;">' + esc(f[r[1]] || '(not provided)') + '</td></tr>'
    }).join('') +
    '</table>'
  )
}

/** The Brevo request, or null when the keys file is missing, unfilled or invalid. */
function brevoRequest(form, f, cfg) {
  var key = typeof cfg.key === 'string' ? cfg.key : ''
  if (!/^xkeysib-[A-Za-z0-9-]{20,}$/.test(key) || key.indexOf('PASTE') !== -1) return null
  if (!EMAIL.test(cfg.sender || '') || !EMAIL.test(cfg.receiver || '')) return null
  return {
    url: 'https://api.brevo.com/v3/smtp/email',
    options: {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json', 'api-key': key },
      body: JSON.stringify({
        sender: { name: 'Logical Triangle Website', email: cfg.sender },
        to: [{ email: cfg.receiver }],
        replyTo: form.replyTo(f),
        subject: form.subject(f),
        textContent: emailText(form, f),
        htmlContent: emailHtml(form, f),
      }),
    },
  }
}

function reply(r, code, obj) {
  r.headersOut['Content-Type'] = 'application/json'
  r.headersOut['Cache-Control'] = 'no-store'
  r.headersOut['X-Content-Type-Options'] = 'nosniff'
  r.return(code, JSON.stringify(obj))
}

async function handle(r, form) {
  if (r.method !== 'POST') return reply(r, 405, { error: 'Method not allowed.' })
  // Browsers always send Origin on a fetch POST; a missing or foreign one is a script or another site
  if (SITES.indexOf(r.headersIn.Origin || '') === -1) return reply(r, 403, { error: 'Not allowed.' })
  var fetchSite = r.headersIn['Sec-Fetch-Site']
  if (fetchSite && fetchSite !== 'same-origin') return reply(r, 403, { error: 'Not allowed.' })
  if (String(r.headersIn['Content-Type'] || '').toLowerCase().indexOf('application/json') !== 0) return reply(r, 415, { error: 'Invalid request.' })

  var data
  try {
    data = JSON.parse(r.requestText || '')
  } catch (e) {
    return reply(r, 400, { error: 'Invalid request.' })
  }
  if (!data || typeof data !== 'object' || Array.isArray(data)) return reply(r, 400, { error: 'Invalid request.' })

  for (var h = 0; h < form.honeypots.length; h++) {
    var hp = data[form.honeypots[h]]
    if (typeof hp === 'string' && hp.trim()) return reply(r, 200, { success: true })
  }

  var checked = validate(form, data)
  if (checked.error) return reply(r, 400, { error: checked.error })

  var secret = typeof r.variables.lt_turnstile_secret === 'string' ? r.variables.lt_turnstile_secret : ''
  if (secret && secret.indexOf('PASTE') === -1) {
    var token = data['cf-turnstile-response']
    if (typeof token !== 'string' || !token || token.length > 2048) return reply(r, 400, { error: HUMAN })
    if (!(await humanCheckPasses(secret, token, r.remoteAddress))) return reply(r, 400, { error: HUMAN })
  }

  var req = brevoRequest(form, checked.fields, {
    key: r.variables.lt_brevo_api_key,
    sender: r.variables.lt_sender_email,
    receiver: r.variables.lt_receiver_email,
  })
  if (!req) return reply(r, 503, { error: NOT_SET_UP })

  var res = await ngx.fetch(req.url, req.options)
  if (!res.ok) {
    ngx.log(ngx.ERR, 'lt forms: Brevo replied ' + res.status + ' ' + String(await res.text()).slice(0, 300))
    return reply(r, 502, { error: FAILED })
  }
  return reply(r, 200, { success: true })
}

/** Asks Cloudflare whether the Turnstile token is genuine and unused. Any failure counts as "no". */
async function humanCheckPasses(secret, token, ip) {
  try {
    var res = await ngx.fetch(TURNSTILE_VERIFY, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: 'secret=' + encodeURIComponent(secret) + '&response=' + encodeURIComponent(token) + (ip ? '&remoteip=' + encodeURIComponent(ip) : ''),
    })
    if (!res.ok) return false
    var out = await res.json()
    return out && out.success === true
  } catch (e) {
    ngx.log(ngx.ERR, 'lt forms: Turnstile check failed: ' + e)
    return false
  }
}

/** Entry point (js_content). Any unexpected error still answers with JSON. */
function run(form) {
  return async function (r) {
    try {
      await handle(r, form)
    } catch (e) {
      ngx.log(ngx.ERR, 'lt forms: ' + e)
      try { reply(r, 502, { error: FAILED }) } catch (ignored) { /* already answered */ }
    }
  }
}

export default { contact: run(FORMS.contact), validate, handle, FORMS }
