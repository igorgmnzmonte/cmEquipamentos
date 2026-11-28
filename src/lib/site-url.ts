export const OFFICIAL_URL = 'https://www.cmequipamentos.com.br';

/** Domínio usado em canonical, og:image e JSON-LD. Na prévia do Cloudflare Pages usa a URL da prévia. */
export function resolveSiteUrl(env: { SITE_URL?: string; CF_PAGES_URL?: string }): string {
  return env.SITE_URL || env.CF_PAGES_URL || OFFICIAL_URL;
}
