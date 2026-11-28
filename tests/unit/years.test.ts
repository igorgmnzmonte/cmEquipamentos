import { expect, it } from 'vitest';
import { yearsSince } from '../../src/lib/years';

it('conta anos-calendário desde a fundação', () => {
  expect(yearsSince(2017, new Date('2026-11-28'))).toBe(9);
  expect(yearsSince(2017, new Date('2027-01-01T12:00:00'))).toBe(10);
});
