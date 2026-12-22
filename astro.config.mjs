// @ts-check
import { readFile, writeFile } from 'node:fs/promises';
import { defineConfig } from 'astro/config';
import vercel from '@astrojs/vercel';
import sitemap from '@astrojs/sitemap';

const site = process.env.SITE_URL || 'https://gammaorg.hu';
const siteHost = new URL(site).hostname;

/**
 * The Vercel adapter writes redirect sources without an optional trailing slash (`^/old$`), but our old URLs
 * were published with one (`/old/`) and would end in a 404. Make the slash optional in the build output.
 * @returns {import('astro').AstroIntegration}
 */
const redirectsWithSlash = () => ({
  name: 'redirects-with-slash',
  hooks: {
    'astro:build:done': async () => {
      const file = new URL('./.vercel/output/config.json', import.meta.url);
      const config = JSON.parse(await readFile(file, 'utf8'));
      for (const route of config.routes)
        if (route.status === 301 && route.src.endsWith('$') && !route.src.endsWith('/?$')) route.src = route.src.replace(/\$$/, '/?$');
      await writeFile(file, JSON.stringify(config, null, '\t'));
    },
  },
});

export default defineConfig({
  site,
  // Pages are prerendered to static HTML; only src/pages/api/* (prerender = false) run as Vercel Functions.
  output: 'static',
  adapter: vercel(),
  trailingSlash: 'ignore',
  // URLs of the first build → new structure (Dec 2026 spec: IT Security / Software / Recruitment as main menus)
  redirects: {
    '/szolgaltatasok': '/it-security/',
    '/szolgaltatasok/it-security': '/it-security/penetracios-teszt/',
    '/szolgaltatasok/it-security/[slug]': '/it-security/penetracios-teszt/[slug]',
    '/szolgaltatasok/research': '/research/',
    '/szolgaltatasok/software': '/software/',
    '/szolgaltatasok/recruitment': '/recruitment/',
    '/en/services': '/en/it-security/',
    '/en/services/it-security': '/en/it-security/penetration-testing/',
    '/en/services/it-security/[slug]': '/en/it-security/penetration-testing/[slug]',
    '/en/services/research': '/en/research/',
    '/en/services/software': '/en/software/',
    '/en/services/recruitment': '/en/recruitment/',
    // Rólunk subpages → sections of the continuous home page
    '/rolunk/kepesiteseink': '/#kepesiteseink',
    '/rolunk/partnereink': '/#partnereink',
    '/rolunk/vezetoink': '/#vezetoink',
    '/en/about/certifications': '/en/#certifications',
    '/en/about/clients': '/en/#clients',
    '/en/about/leadership': '/en/#leadership',
    // Karrier subpages → sections of the continuous Karrier page
    '/karrier/nyitott-poziciok': '/karrier/#nyitott-poziciok',
    '/karrier/kivalasztasi-folyamat': '/karrier/#kivalasztasi-folyamat',
    '/karrier/miert-mi': '/karrier/#miert-mi',
    '/karrier/amit-kinalunk': '/karrier/#amit-kinalunk',
    '/karrier/kollegaink-mondtak': '/karrier/#kollegaink-mondtak',
    '/karrier/cv-bekuldese': '/karrier/#cv-bekuldese',
    '/karrier/kapcsolat': '/karrier/#kapcsolat',
    '/en/careers/open-positions': '/en/careers/#open-positions',
    '/en/careers/selection-process': '/en/careers/#selection-process',
    '/en/careers/why-us': '/en/careers/#why-us',
    '/en/careers/benefits': '/en/careers/#benefits',
    '/en/careers/testimonials': '/en/careers/#testimonials',
    '/en/careers/send-cv': '/en/careers/#send-cv',
    '/en/careers/contact': '/en/careers/#contact',
  },
  i18n: {
    defaultLocale: 'hu',
    locales: ['hu', 'en'],
    routing: { prefixDefaultLocale: false },
  },
  integrations: [
    redirectsWithSlash(),
    sitemap({
      i18n: { defaultLocale: 'hu', locales: { hu: 'hu-HU', en: 'en-US' } },
      filter: (page) => !page.includes('/api/'),
    }),
  ],
  image: { responsiveStyles: true },
  // Forms are protected against cross-site POSTs. Behind a reverse proxy Astro trusts
  // X-Forwarded-Host only for these domains (derived from SITE_URL, + www).
  security: {
    checkOrigin: true,
    allowedDomains: [
      { hostname: siteHost, protocol: 'https' },
      { hostname: `www.${siteHost.replace(/^www\./, '')}`, protocol: 'https' },
    ],
  },
});
