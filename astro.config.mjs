// @ts-check
import { defineConfig } from 'astro/config';
import vercel from '@astrojs/vercel';
import sitemap from '@astrojs/sitemap';

const site = process.env.SITE_URL || 'https://gammaorg.hu';
const siteHost = new URL(site).hostname;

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
  },
  i18n: {
    defaultLocale: 'hu',
    locales: ['hu', 'en'],
    routing: { prefixDefaultLocale: false },
  },
  integrations: [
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
