// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://mhamaji.github.io',
  integrations: [
    sitemap({
      // Adds hreflang links between the English and Portuguese pages in the sitemap.
      i18n: { defaultLocale: 'en', locales: { en: 'en', pt: 'pt-BR' } },
    }),
  ],
});
