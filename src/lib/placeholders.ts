import type { Stat } from '../data/stats';

export function collectPlaceholders(stats: Stat[]): string[] {
  return stats.filter((s) => s.placeholder).map((s) => s.label);
}
