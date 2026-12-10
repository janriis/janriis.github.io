// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  // User site on GitHub Pages: served from the domain root, so no `base` is needed.
  site: 'https://janriis.github.io',
  trailingSlash: 'always',
});
