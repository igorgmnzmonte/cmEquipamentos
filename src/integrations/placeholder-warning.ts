import type { AstroIntegration } from 'astro';
import { stats } from '../data/stats';
import { collectPlaceholders } from '../lib/placeholders';

export function placeholderWarning(): AstroIntegration {
  return {
    name: 'cm-placeholder-warning',
    hooks: {
      'astro:build:done': ({ logger }) => {
        const pending = collectPlaceholders(stats);
        if (pending.length) logger.warn(`Dados de exemplo pendentes: ${pending.join(', ')}`);
      },
    },
  };
}
