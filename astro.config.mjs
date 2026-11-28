// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import { placeholderWarning } from './src/integrations/placeholder-warning.ts';

export default defineConfig({
  site: 'https://www.cmequipamentos.com.br',
  integrations: [placeholderWarning()],
  vite: { plugins: [tailwindcss()] },
});
