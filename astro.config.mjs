// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import { resolveSiteUrl } from './src/lib/site-url.ts';
import { placeholderWarning } from './src/integrations/placeholder-warning.ts';

export default defineConfig({
  site: resolveSiteUrl(process.env),
  integrations: [placeholderWarning()],
  vite: { plugins: [tailwindcss()] },
});
