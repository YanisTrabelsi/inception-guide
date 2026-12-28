import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import { satteri } from '@astrojs/markdown-satteri';
import { typographieFrancaise } from './src/lib/typographie.mjs';

// Sur GitHub Pages, le workflow fournit SITE_URL et BASE_PATH (voir README).
export default defineConfig({
  site: process.env.SITE_URL || 'http://localhost:4321',
  base: process.env.BASE_PATH || '/',
  trailingSlash: 'always',
  compressHTML: true,
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  integrations: [mdx()],
  markdown: {
    processor: satteri({ mdastPlugins: [typographieFrancaise()] }),
    shikiConfig: { theme: 'css-variables' },
  },
});
