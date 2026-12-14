// @ts-check
import { defineConfig } from 'astro/config';

// Until launch the site lives at the GitHub Pages test address below.
// At launch: set site to 'https://heyshich.com', remove base, and add public/CNAME.
export default defineConfig({
  site: 'https://heyshich.github.io',
  base: '/heyshich-site',
});
