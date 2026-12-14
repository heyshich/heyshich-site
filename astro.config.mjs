// @ts-check
import { defineConfig } from 'astro/config';
import { satteri } from '@astrojs/markdown-satteri';
import { imageRows } from './src/plugins/image-rows.mjs';

// Until launch the site lives at the GitHub Pages test address below.
// At launch: set site to 'https://heyshich.com', remove base, and add public/CNAME.
export default defineConfig({
  site: 'https://heyshich.github.io',
  base: '/heyshich-site',
  // Images: Astro makes several sizes of each and the browser picks the right one.
  image: { layout: 'constrained' },
  // Markdown: images placed on consecutive lines become one row (see src/plugins/image-rows.mjs).
  markdown: { processor: satteri({ hastPlugins: [imageRows] }) },
});
