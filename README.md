# Logical Triangle Ltd Website

The website of **Logical Triangle Ltd**, an IT company in Dhaka and London that builds ERP, training-management
and mobile software for government offices, NGOs and companies in Bangladesh and the UK.

**Live:** [logicaltriangle.co](https://logicaltriangle.co/)

![Logical Triangle homepage](./screenshots/ltc-homepage.jpg)

---

## The redesign

The site was rebuilt from a generic template look (glowing globe, floating stat chips, stock "ERP" artwork) into
a calm, believable Dhaka/London firm:

- **Brand colours only:** the logo's blue and yellow, with ink, paper and hairlines. The yellow square from the logo
  reappears as the site's one recurring shape.
- **Real places and people:** photos of Motijheel, the Dhaka skyline and a Bangladeshi software team (licensed
  Pexels stand-ins until the company's own photos arrive; see `public/photos/CREDITS.md`).
- **A little Bangla:** ঢাকা and লন্ডন set in Tiro Bangla beside the English, never as decoration for its own sake.
- **Facts only:** numbers that could not be confirmed were removed. What remains: since 2013, BASIS member, ERP
  tested by IIT at the University of Dhaka, two offices, and the real client list.

### Brand reveal

On the first homepage visit the logo mark builds on a white screen, then the screen opens like an automatic door
along the chevron's edge: the left door carries the yellow square away and the right door pushes the arrow forward.
It plays once per browser session, never blocks clicks, and is skipped for people who prefer reduced motion.

![Brand reveal, mid-opening](./screenshots/brand-reveal.png)

### Homepage

![Full homepage](./screenshots/homepage-full.jpg)

### Inner pages

Every page shares the homepage's look: a blue hero with a breadcrumb and a photo, hairline grids instead of
icon cards, and a closing call to action worded for that page. Five of the six service pages are built from one template
(`components/page/ServiceTemplate.tsx`) with each page's own content; ERP, the main product, has its own page.

| About | Clients |
| --- | --- |
| ![About page](./screenshots/about.jpg) | ![Clients page](./screenshots/clients.jpg) |
| **ERP** | **Mobile apps** |
| ![ERP page](./screenshots/erp.jpg) | ![Mobile app development page](./screenshots/mobile-apps.jpg) |

The full ERP page: overview, seven modules, the problems it fixes, a six-step rollout and who it is for.

![Full ERP page](./screenshots/erp-full.jpg)

### On phones

Two columns wherever the content fits: client sectors, offices, footer links.

| Homepage | Two-column sections |
| --- | --- |
| ![Homepage on a phone](./screenshots/homepage-mobile.jpg) | ![Two-column sectors on a phone](./screenshots/mobile-two-columns.png) |

### Contact

The form lists the company's real services, validates as you type, and is checked again on the server.

![Contact page](./screenshots/ltc-contact.png)

### Footer

Built around an SVG version of the logo, with every service, both offices and the company's credentials.

![Footer](./screenshots/footer.png)

### Error pages

The 404 and 500 pages show their status digits filling with water.

![404 page](./screenshots/error-404.png)

---

## How it is built

| Part | What |
| --- | --- |
| Framework | Next.js 16.5 (App Router), React 19, TypeScript, Tailwind CSS 4 |
| Output | A **static export**: `npm run build` writes plain files to `out/`, served by nginx. No Node.js server. |
| Contact form | Handled by nginx itself through its njs module (`deploy/lt-forms.js`), emailed through Brevo |
| Type | Schibsted Grotesk (headings), Hanken Grotesk (text), Tiro Bangla, all self-hosted by `next/font` |
| Motion | CSS only: water-fill buttons, scroll-driven reveals, page fade-in, the door reveal; all respect reduced motion |

```
app/                 pages (home, about, contact, clients, six service pages, legal, 404/500)
components/page/     inner-page hero, section header, service template, legal header
components/home/     homepage sections
components/brand/    logo and mark (SVG), door reveal, water-fill digits, error view
components/layout/   nav and footer
lib/site-data/       company facts, services, clients, offices: edit content here
deploy/              nginx config, njs form handler and its tests, server hardening script
scripts/             post-build steps: prefetch file names, per-page script policy, output checks
```

## Develop

```bash
npm ci
npm run dev                      # http://localhost:3000
npm run build                    # static site in out/
node deploy/lt-forms.test.mjs    # contact form handler checks
```

The contact form only sends from the deployed site (nginx handles `/api/contact`); locally it shows its error
message.

## SEO

- Each page has its own title, description (125–150 characters) and canonical URL on `logicaltriangle.co`.
- Structured data: the company (addresses, contact points, BASIS membership, services) on every page, plus a
  Service and breadcrumb trail on each service page.
- `sitemap.xml`, `robots.txt`, a 1200×630 share image and a favicon drawn from the logo mark.

## Security

A static site with one small server-side piece (the form handler), so there is little to attack. In short: a
strict per-page script policy that blocks injected scripts, a form handler that validates and escapes everything,
locked-down nginx, and a server hardening script. Details, plus the DNS and server steps that live outside this
repo, are in [SECURITY.md](./SECURITY.md).

## Deploy

See [DEPLOYMENT.md](./DEPLOYMENT.md): build, upload `out/`, install the nginx config and the form handler.
