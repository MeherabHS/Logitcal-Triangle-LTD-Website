# Deploying logicaltriangle.co

The site is a **static export**: `npm run build` writes plain HTML, CSS, JS and images to `out/`, and nginx serves
them from disk. There is no Node.js server, PM2 or Docker on the server. The contact form is handled by nginx
itself through its njs module (`deploy/lt-forms.js`), which validates the message and emails it through Brevo.

## 1. Build (on your computer)

```bash
npm ci
node deploy/lt-forms.test.mjs   # checks the form handler's validation
npm run build                   # writes out/; postbuild fixes prefetch names, adds each page's script policy, checks it
# with the spam check on (see SECURITY.md): NEXT_PUBLIC_TURNSTILE_SITE_KEY=0x... npm run build
```

Check that `out/index.html`, `out/404.html`, `out/50x.html`, `out/sitemap.xml` and `out/robots.txt` exist.

## 2. Upload the site

Copy the contents of `out/` to `/var/www/logicaltriangle/out` on the server, for example:

```bash
tar -C out -czf site.tgz . && scp site.tgz root@SERVER:/tmp/
ssh root@SERVER 'mkdir -p /var/www/logicaltriangle/out.new && tar -xzf /tmp/site.tgz -C /var/www/logicaltriangle/out.new \
  && cd /var/www/logicaltriangle && rm -rf out.old && { [ -d out ] && mv out out.old || true; } && mv out.new out'
```

The previous copy stays in `out.old`, so rolling back is one `mv`.

## 3. nginx (first time only)

1. Make sure nginx has the njs module: `nginx -V 2>&1 | grep -o njs` or `apt install libnginx-mod-http-js`
   (on aaPanel, use an nginx build that includes njs). The module is loaded with
   `load_module modules/ngx_http_js_module.so;` at the top of `nginx.conf` if your build needs it.
2. Copy the files:

   | From this repo | To the server |
   | --- | --- |
   | `deploy/nginx/logicaltriangle.conf` | `/etc/nginx/sites-available/logicaltriangle` (symlink into `sites-enabled`) |
   | `deploy/nginx/logicaltriangle-headers.conf` | `/etc/nginx/snippets/logicaltriangle-headers.conf` |
   | `deploy/lt-forms.js` | `/etc/nginx/njs/lt-forms.js` |
   | `deploy/lt-form-keys.example.conf` | `/etc/nginx/lt-form-keys.conf`, then fill in the Brevo key and addresses |
   | `deploy/fail2ban/*` | `/etc/fail2ban/` (unchanged from before) |

3. Keep the rate-limit zones from before in `/etc/nginx/conf.d/rate_limits.conf` (listed at the top of
   `logicaltriangle.conf`).
4. Point the certificate paths in `logicaltriangle.conf` at your certificate for `logicaltriangle.co`.
5. `nginx -t && systemctl reload nginx`
6. Harden the server and set up the email DNS records: see [SECURITY.md](./SECURITY.md).

The old Node.js app on port 3000 (PM2) is no longer needed once the new config is live: `pm2 delete all`.

## 4. Check

- `https://logicaltriangle.co/` loads, and `https://www.logicaltriangle.co/` redirects to it.
- A made-up address such as `/nope` shows the site's 404 page.
- Send a test message from `/contact`. If it says "The form is not set up yet", the keys file is missing or
  still has the placeholder key.
- Response headers include `Content-Security-Policy` and `Strict-Transport-Security`, and no nginx version:
  `curl -sI https://logicaltriangle.co/ | grep -iE "content-security|strict-transport|server:"`
- Pages refuse anything but GET/HEAD, and the form refuses other sites:
  `curl -s -o /dev/null -w "%{http_code}\n" -X POST https://logicaltriangle.co/` gives 404 (a 403 shown as the 404 page);
  `curl -s -X POST -H "Origin: https://evil.example" -H "Content-Type: application/json" -d "{}" https://logicaltriangle.co/api/contact` gives `{"error":"Not allowed."}`.
- Hidden and server files are never served: `/.git/config`, `/.env` and `/x.php` all return 404.

## Security notes

- Nothing on the server runs site code except `deploy/lt-forms.js`. It reads only known fields, checks type and
  length, accepts dropdown values only from a fixed list, strips line breaks from single-line fields and
  HTML-escapes everything in the email. `node deploy/lt-forms.test.mjs` covers these rules and fails if the form's
  options and the handler's list drift apart.
- Scripts: every page carries its own strict policy (a `<meta http-equiv="Content-Security-Policy">` written by
  `scripts/csp-hashes.mjs` during the build) that allows only that page's own inline scripts, by SHA-256 hash, plus
  the site's script files. Injected `<script>` tags, `onclick=`/`onerror=` attributes and `javascript:` links are
  refused by the browser. The build fails if any page is missing its policy or has a script the policy doesn't list.
  nginx's header still carries `'unsafe-inline'` only because one header serves every page; browsers apply both
  policies, so the per-page one decides. Pages must be served exactly as built: editing the HTML on the server
  (or a CDN that rewrites it) would break the hashes and stop the scripts.
- No visitor input is ever written into a page. The structured data (JSON-LD) is built from the site's own data
  and escaped (`lib/json-ld.ts`), and `npm run build` fails if any JSON-LD block contains a raw `<`.
- Secrets: the Brevo key lives only in `/etc/nginx/lt-form-keys.conf` on the server. `.env*` files are gitignored;
  the old `.env.local` SMTP settings are no longer used by anything.
- Keep dependencies patched: `npm audit` before each release (0 known vulnerabilities as of 2026-12-12, Next 16.5.1).
