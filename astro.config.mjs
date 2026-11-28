// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import { resolveSiteUrl } from './src/lib/site-url.ts';
import { placeholderWarning } from './src/integrations/placeholder-warning.ts';

export default defineConfig({
  site: resolveSiteUrl(process.env),
  // GitHub Pages serve o site em /cmEquipamentos; o workflow define BASE_PATH. Em domínio próprio fica '/'.
  base: process.env.BASE_PATH || '/',
  integrations: [placeholderWarning()],
  vite: { plugins: [tailwindcss()] },
});
