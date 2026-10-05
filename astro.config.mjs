import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import icon from 'astro-icon';

// Set SITE_URL in Vercel once a custom domain is attached; canonical URLs,
// the sitemap, robots.txt and llms.txt all derive from it.
const site = process.env.SITE_URL ?? 'https://tejasdavande.vercel.app';

export default defineConfig({
  site,
  trailingSlash: 'never',
  build: { format: 'file' },
  integrations: [
    sitemap({ filter: (page) => !page.includes('/404') }),
    icon(),
  ],
});
