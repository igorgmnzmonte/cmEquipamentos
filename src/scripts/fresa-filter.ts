import type { Material } from '../data/fresas';

/** Mostra só os cartões que servem para o material (null = todos) e devolve quantos ficaram visíveis. */
export function aplicarFiltro(root: HTMLElement, m: Material | null): number {
  let visiveis = 0;
  for (const card of root.querySelectorAll<HTMLElement>('article[data-materiais]')) {
    const serve = m === null || (card.dataset.materiais ?? '').split(/\s+/).includes(m);
    card.toggleAttribute('hidden', !serve);
    if (serve) visiveis++;
  }
  return visiveis;
}

/** Texto do contador: "8 tipos", "2 tipos para ACM", "1 tipo para Alumínio". */
export function contadorTexto(n: number, nomeMaterial?: string): string {
  const tipos = `${n} ${n === 1 ? 'tipo' : 'tipos'}`;
  return nomeMaterial ? `${tipos} para ${nomeMaterial}` : tipos;
}

/** O id aponta para um cartão que o filtro está escondendo? */
export function cartaoOculto(root: HTMLElement, id: string): boolean {
  if (!id) return false;
  const card = [...root.querySelectorAll<HTMLElement>('article[data-materiais]')].find((c) => c.id === id);
  return !!card?.hasAttribute('hidden');
}
