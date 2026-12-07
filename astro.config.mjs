// @ts-check
import { defineConfig } from 'astro/config';
import node from '@astrojs/node';
import sitemap from '@astrojs/sitemap';

const site = process.env.SITE_URL || 'https://gammaorg.hu';
const siteHost = new URL(site).hostname;

export default defineConfig({
  site,
  // Pages are prerendered to static HTML; only src/pages/api/* (prerender = false) run on the Node server.
  output: 'static',
  adapter: node({ mode: 'standalone' }),
  trailingSlash: 'ignore',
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
