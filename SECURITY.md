# Security

What protects logicaltriangle.co, and the few steps that have to be done outside this repo (server and DNS).
Deployment itself is in [DEPLOYMENT.md](./DEPLOYMENT.md).

## What the site does on its own

- **Static site.** No database, admin login, CMS or Node.js server: nothing to log into or inject into.
- **Scripts.** Every page carries a strict policy listing its own inline scripts by SHA-256 hash
  (`scripts/csp-hashes.mjs`). Injected `<script>` tags, `onclick=` attributes and `javascript:` links are refused
  by the browser. The build fails if a page lacks its policy (`scripts/check-output.mjs`).
- **Contact form** (`deploy/lt-forms.js`, run by nginx): same-site JSON posts only; each field type- and
  length-checked; dropdowns accept only their listed options; no line breaks in single-line fields (no email
  header injection); everything in the email HTML-escaped; link-stuffed messages refused; honeypot; per-IP rate
  limit; optional Cloudflare Turnstile. `node deploy/lt-forms.test.mjs` covers all of it.
- **nginx** (`deploy/nginx/`): hides its version, pages answer GET/HEAD only, hidden and server files return
  404, security headers on every response, scanners logged for fail2ban.

## 1. Spam protection: switch on Cloudflare Turnstile (free)

1. Cloudflare dashboard > Turnstile > Add site: domain `logicaltriangle.co`, widget mode "Managed".
2. Put the **secret key** in `/etc/nginx/lt-form-keys.conf` on the server: `set $lt_turnstile_secret "0x...";`
3. Build with the **site key**: `NEXT_PUBLIC_TURNSTILE_SITE_KEY=0x... npm run build`, upload `out/`, then
   `nginx -t && systemctl reload nginx`.

From then on nginx refuses any message without a valid "I'm human" token, and refuses everything if Cloudflare
can't be reached (fail closed). Leave both empty to keep it off.

## 2. Server: run the hardening script

Copy `deploy/harden-server.sh` to the server and run it as root, keeping a second SSH session open:

```bash
bash harden-server.sh                  # report only
bash harden-server.sh --apply 203.0.113.7   # your office IP: the aaPanel port opens only to it
bash harden-server.sh --apply tunnel        # or close the panel port and reach it through an SSH tunnel
```

It switches on automatic security updates, makes SSH key-only (only if a key is already installed, and only
after `sshd -t` passes), turns on the firewall for ports 22/80/443, starts fail2ban, checks the njs module and the
form keys file's permissions, and reports on aaPanel. Two aaPanel settings it can only report, so do them in the
panel: **Settings > Google authenticator** (two-factor login) and **Settings > Security entrance**.

## 3. Email: DNS records

Checked on 2026-12-12 with public DNS:

| Domain | Today | To do |
| --- | --- | --- |
| `logicaltriangle.co` | SPF includes Brevo, DMARC `p=quarantine`, DKIM for the server's own mail, mail server `mail.logicaltriangle.co` | **Authenticate the domain in Brevo** (below). Add CAA. Later, DMARC `p=reject`. |
| `logicaltriangle.com` | Sends and receives no email (SPF `-all`, null MX); the website address points at a parking service, not your server | If the company owns it: add a DMARC reject record so nobody can pretend to send from it, and consider redirecting it to `.co`. |

The site's addresses were changed from `@logicaltriangle.com` (which bounces) to `@logicaltriangle.co`. Make sure
`info@`, `sales@`, `support@` and `uk@logicaltriangle.co` exist as mailboxes or aliases.

**Brevo domain authentication (important).** The form emails go out through Brevo as `info@logicaltriangle.co`.
Without Brevo's DKIM records they fail DMARC alignment, and the domain's `p=quarantine` policy sends them to spam.
In Brevo: **Senders, domains & dedicated IPs > Domains > Add a domain > logicaltriangle.co**, then add the records
it shows (a `brevo-code` TXT and two DKIM CNAMEs, `brevo1._domainkey` and `brevo2._domainkey`) and click
Authenticate.

**Records to add** (in the DNS provider for each domain):

```
; logicaltriangle.co: only Let's Encrypt may issue certificates for the domain (aaPanel's default issuer)
logicaltriangle.co.          CAA  0 issue "letsencrypt.org"
logicaltriangle.co.          CAA  0 iodef "mailto:admin@logicaltriangle.co"

; logicaltriangle.com: sends no mail, so tell receivers to reject anything claiming to be from it
_dmarc.logicaltriangle.com.  TXT  "v=DMARC1; p=reject; sp=reject; adkim=s; aspf=s"
*._domainkey.logicaltriangle.com. TXT "v=DKIM1; p="
```

If certificates come from another issuer, use its CAA name instead of `letsencrypt.org`. After a few weeks of DMARC
reports at `admin@logicaltriangle.co` showing Brevo and the mail server passing, change `logicaltriangle.co`'s
DMARC from `p=quarantine` to `p=reject`.

## 4. Secrets

- The Brevo API key and Turnstile secret live only in `/etc/nginx/lt-form-keys.conf` on the server, readable by
  root and nginx (`chmod 640`; the hardening script checks this). Never commit a filled copy.
- `.env*` files are gitignored. The old `.env.local` SMTP settings are not used by anything any more: delete the
  file, and change that SMTP password if it was ever shared.

## Before each release

```bash
npm audit                          # 0 known vulnerabilities on 2026-12-12 (Next 16.5.1)
node deploy/lt-forms.test.mjs
npm run build                      # fails if any page is missing its script policy or JSON-LD is unsafe
```

After deploying, check https://securityheaders.com, https://developer.mozilla.org/en-US/observatory and
https://www.ssllabs.com/ssltest/ for logicaltriangle.co.
