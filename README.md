# Gammaorg Zrt. weboldal

A bilingual (Hungarian default, English) company site built with **Astro 7** and the Vercel adapter.
Pages are prerendered to static HTML. Only the two form endpoints (`/api/cv`, `/api/quote`) run as Vercel Functions and send email over SMTP.

## Run locally

```bash
npm install
cp .env.example .env        # SMTP + recipients; localhost:1025 works with Mailpit
npm run dev                 # http://localhost:4321
```

Form emails in development go to Mailpit (`../mailpit-local`, UI at http://localhost:8025).

## Build and deploy

```bash
npm run build               # → Vercel-compatible static output + serverless functions
npm run check-links         # verifies every internal link and #anchor in the build
```

Deploy the repository to Vercel using the Astro framework preset and its default output directory.
Set `SITE_URL` before building, since it's used for canonical URLs, the sitemap and the forms' cross-site protection (`security.allowedDomains`). A domain that isn't listed there gets a 403 on form posts. Configure the SMTP and recipient variables from `.env.example` in Vercel as well.

## Where things live

| What | Where |
|---|---|
| Hungarian / English page routes | `src/pages/` (HU) and `src/pages/en/` (EN) – thin wrappers around `src/views/*` |
| UI strings (menu, buttons, form messages) | `src/i18n/ui.ts` |
| URL map HU ↔ EN (language switcher, hreflang) | `src/i18n/routes.ts` |
| IT security services (15) | `src/data/services.hu.ts`, `src/data/services.en.ts` |
| FAQ (home + services) | `src/data/faq.ts` |
| Home page (hero, about, certifications, clients, leadership, pentest intro) | `src/views/HomeView.astro`; section ids in `homeAnchors` (`src/i18n/routes.ts`) |
| About / certs / partners / leaders / HR team | `src/data/about.ts` |
| Careers page (one continuous page; only the job ads are separate) | `src/views/CareersView.astro`; section ids in `careersAnchors` (`src/i18n/routes.ts`) |
| Careers texts, testimonials, selection process | `src/data/careers.ts` |
| Job ads | `src/data/jobs.ts` (new job = new object in both languages, page is generated) |
| Blog posts | `src/content/blog/hu/*.md`, `src/content/blog/en/*.md` (same `translationKey` links the two languages) |
| Contacts, offices, maps | `src/data/contact.ts` |
| Form email logic | `src/pages/api/*.ts`, `src/lib/mail.ts`, validation shared with the browser in `src/lib/validate.ts` |
| Design tokens / base styles | `src/styles/global.css` |
| Photos, portraits, partner logos, badges | Web-size images used by the site: `src/assets/` (photos, team, partners, brand, certs) |
| Original client files (not used by the build) | `source-material/` (photos, team, partner-logos, brand, documents) |

### Case studies
Case studies are blog posts with `category: case-study`; they also appear on the Software page. Optional: `lead` (opening paragraph) and `art` (drawn cover, see `src/components/CaseArt.astro`).

### Adding a blog post
Create `src/content/blog/hu/<slug>.md` and optionally `src/content/blog/en/<slug>.md` with frontmatter
`title, description, date, lang, slug, translationKey` (+ optional `cover`, `coverAlt`, `tags`). Listing, pagination (9/page), SEO tags and sitemap update automatically.

### Forms
- CV form: all fields required, PDF only (extension, MIME type and `%PDF` magic bytes are checked), max 10 MB. It's emailed with the attachment to `HR_TO`, with Reply-To set to the applicant.
- Quote form: all fields required, multi-select of the 15 IT security services + other business lines. `?service=<id>` pre-selects a service (used by the CTA on every service page). It's emailed to `QUOTE_TO`.
- Both forms validate the same way in the browser and on the server. They also use a honeypot and a minimum fill time, rate-limit to 5 submissions per IP per 10 minutes, and escape the email bodies. They still work without JavaScript (normal POST, then a redirect to a confirmation anchor).

See **TODO.md** for content still to be supplied by the client.
