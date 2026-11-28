type Win = { open: (url: string, target: string) => { opener: unknown } | null; location: { href: string } };

/** Abre o WhatsApp numa aba nova; se o navegador (ex.: in-app do Instagram) bloquear, navega na mesma aba. */
export function openWhatsApp(url: string, win: Win): void {
  const tab = win.open(url, '_blank');
  if (tab) tab.opener = null;
  else win.location.href = url;
}
