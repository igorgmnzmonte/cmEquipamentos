import { expect, it } from 'vitest';
import { joinBase } from '../../src/lib/base-path';

it('prefixa o caminho com a subpasta do GitHub Pages', () => {
  expect(joinBase('/cmEquipamentos', '/assets/motion/motion.js')).toBe('/cmEquipamentos/assets/motion/motion.js');
  expect(joinBase('/cmEquipamentos/', 'og-cm.jpg')).toBe('/cmEquipamentos/og-cm.jpg');
});

it('na raiz do domínio não muda nada', () => {
  expect(joinBase('/', '/og-cm.jpg')).toBe('/og-cm.jpg');
  expect(joinBase('', 'favicon-32.png')).toBe('/favicon-32.png');
});
