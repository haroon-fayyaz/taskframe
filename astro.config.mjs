import { defineConfig } from 'astro/config';

const site = process.env.ASTRO_SITE ?? 'https://jobphotoreport.app';
const rawBase = process.env.ASTRO_BASE ?? '/';
const base = rawBase === '/' ? '/' : rawBase.endsWith('/') ? rawBase : `${rawBase}/`;

export default defineConfig({
  output: 'static',
  site,
  base,
  compressHTML: true,
});