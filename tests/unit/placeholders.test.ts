import { expect, it } from 'vitest';
import { stats } from '../../src/data/stats';
import { collectPlaceholders } from '../../src/lib/placeholders';

it('lista os números ainda fictícios', () => {
  expect(collectPlaceholders(stats)).toEqual(['máquinas entregues', 'estados atendidos']);
});

it('ignora números confirmados', () => {
  expect(collectPlaceholders([{ value: 3, label: 'x' }])).toEqual([]);
});
