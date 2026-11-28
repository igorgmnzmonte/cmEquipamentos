import { describe, expect, it } from 'vitest';
import { resolveSiteUrl } from '../../src/lib/site-url';
import { openWhatsApp } from '../../src/lib/open-whatsapp';

describe('resolveSiteUrl', () => {
  it('usa SITE_URL quando definido', () => {
    expect(resolveSiteUrl({ SITE_URL: 'https://a.example', CF_PAGES_URL: 'https://b.pages.dev' })).toBe('https://a.example');
  });
  it('usa a URL da prévia do Cloudflare Pages', () => {
    expect(resolveSiteUrl({ CF_PAGES_URL: 'https://b.pages.dev' })).toBe('https://b.pages.dev');
  });
  it('cai no domínio oficial', () => {
    expect(resolveSiteUrl({})).toBe('https://www.cmequipamentos.com.br');
  });
});

describe('openWhatsApp', () => {
  it('abre em nova aba e corta o opener', () => {
    const tab = { opener: {} as unknown };
    const win = { open: () => tab, location: { href: '' } };
    openWhatsApp('https://wa.me/x', win);
    expect(tab.opener).toBeNull();
    expect(win.location.href).toBe('');
  });
  it('navega na mesma aba quando o pop-up é bloqueado', () => {
    const win = { open: () => null, location: { href: '' } };
    openWhatsApp('https://wa.me/x', win);
    expect(win.location.href).toBe('https://wa.me/x');
  });
});
