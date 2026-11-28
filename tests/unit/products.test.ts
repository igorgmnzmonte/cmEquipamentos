import { describe, expect, it } from 'vitest';
import { allModels, featuredRouters } from '../../src/data/products';
import { href } from '../../src/lib/base-path';

describe('products', () => {
  it('tem 3 máquinas com slugs únicos', () => {
    expect(featuredRouters.map((p) => p.slug)).toEqual(['cmrouter-x', 'force-x', 'x-5-0-duo']);
  });

  it('modelos do orçamento sem a Blue e com Fresas', () => {
    expect(allModels).not.toContain('CMRouter Blue 1.0');
    expect(allModels).toContain('Fresas');
  });

  it('href é alias de asset', () => {
    expect(typeof href).toBe('function');
  });
});
