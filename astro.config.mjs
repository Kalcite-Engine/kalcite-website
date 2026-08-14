import { defineConfig } from 'astro/config';

const base = process.env.SITE_BASE ?? '/kalcite-website';
export default defineConfig({
  site: process.env.SITE_URL ?? 'https://kalcite-engine.github.io',
  base,
  output: 'static',
});
