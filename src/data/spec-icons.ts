import type { IconName } from '../components/Icon.astro';

/** ícone de cada linha da ficha técnica (ficha e comparação usam o mesmo) */
export const specIcons: Partial<Record<string, IconName>> = {
  Controladora: 'controller',
  Motor: 'motor',
  Spindle: 'spindle',
  Deslocamento: 'travel',
};
