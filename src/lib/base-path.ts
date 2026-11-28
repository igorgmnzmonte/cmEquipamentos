/** Junta a subpasta do site (ex.: /cmEquipamentos no GitHub Pages) a um caminho de public/. */
export function joinBase(base: string, path: string): string {
  const b = base.replace(/\/+$/, '');
  const p = path.replace(/^\/+/, '');
  return `${b}/${p}`;
}

/** Caminho de um arquivo de public/ já com a subpasta configurada no astro.config. */
export const asset = (path: string) => joinBase(import.meta.env.BASE_URL, path);

/** Link para outra página do site, com a subpasta configurada. */
export const href = asset;

/** URL absoluta da raiz do site, sempre com barra no fim (ex.: https://host/cmEquipamentos/). */
export const baseUrl = (origin: string | URL) => new URL(joinBase(import.meta.env.BASE_URL, ''), origin).href;
