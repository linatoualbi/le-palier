// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import markdoc from '@astrojs/markdoc';
import keystatic from '@keystatic/astro';
import sitemap from '@astrojs/sitemap';
import netlify from '@astrojs/netlify';

// Adresse définitive à confirmer quand le domaine sera réservé.
const SITE = process.env.SITE_URL || 'https://lepalier.ca';
// Aperçus Netlify (PR, branches) : les contenus « brouillon » et « à valider » sont visibles pour que Lina puisse les relire.
const APERCU = ['deploy-preview', 'branch-deploy'].includes(process.env.CONTEXT || '');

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
  vite: { define: { 'import.meta.env.APERCU': JSON.stringify(APERCU) }, optimizeDeps: { exclude: ['maplibre-gl'] } },
});
