// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import markdoc from '@astrojs/markdoc';
import keystatic from '@keystatic/astro';
import sitemap from '@astrojs/sitemap';
import netlify from '@astrojs/netlify';

// Adresse définitive à confirmer quand le domaine sera réservé.
const SITE = process.env.SITE_URL || 'https://lepalier.ca';

export default defineConfig({
  site: SITE,
  trailingSlash: 'always',
  adapter: netlify(),
  integrations: [
    react(),
    markdoc(),
    keystatic(),
    sitemap({
      filter: (page) => !page.includes('/keystatic') && !page.includes('/merci/'),
      i18n: { defaultLocale: 'fr', locales: { fr: 'fr-CA', en: 'en-CA' } },
    }),
  ],
  image: { layout: 'constrained' },
});
