// Verificação de layout no navegador: node scripts/check-layout.mjs <baseUrl>
// Percorre as páginas do site em 10 tamanhos de tela e falha (exit 1) se algo passar do fim
// da seção, se um texto for cortado por um ancestral com overflow, se houver rolagem lateral,
// erro no console ou resposta HTTP >= 400.
import { chromium } from 'playwright';

const base = (process.argv[2] || 'http://localhost:4321').replace(/\/+$/, '') + '/';
const pages = ['', 'maquinas/cmrouter-x/', 'maquinas/force-x/', 'maquinas/x-5-0-duo/', 'fresas/'];
const sizes = [
  [1920, 1080], [1536, 864], [1440, 900], [1366, 768], [1280, 720],
  [1024, 768], [768, 1024], [390, 844], [360, 640], [320, 568],
];

const browser = await chromium.launch();
let failures = 0;

for (const path of pages) {
  const url = base + path;
  for (const [w, h] of sizes) {
    const page = await browser.newPage({ viewport: { width: w, height: h } });
    const problems = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') problems.push(`console: ${msg.text()}`);
    });
    page.on('pageerror', (err) => problems.push(`erro de script: ${err.message}`));
    page.on('response', (res) => {
      if (res.status() >= 400) problems.push(`HTTP ${res.status()}: ${res.url()}`);
    });
    page.on('requestfailed', (req) => problems.push(`falha de rede: ${req.url()} (${req.failure()?.errorText})`));

    const res = await page.goto(url, { waitUntil: 'networkidle' });
    if (!res) problems.push('sem resposta');
    await page.waitForTimeout(300);

    const found = await page.evaluate(() => {
      const out = [];
      const label = (el) => {
        const id = el.id ? `#${el.id}` : '';
        const cls = String(el.className || '').split(' ').filter(Boolean)[0];
        return el.tagName.toLowerCase() + (id || (cls ? `.${cls}` : ''));
      };
      // texto só para leitor de tela (.sr-only: recorte de 1px) é escondido de propósito
      const visuallyHidden = (el) => {
        for (let n = el; n && n !== document.body; n = n.parentElement) {
          const cs = getComputedStyle(n);
          if ((cs.clip !== 'auto' && cs.clip !== '') || cs.clipPath !== 'none') {
            const r = n.getBoundingClientRect();
            if (r.width <= 1 || r.height <= 1) return true;
          }
        }
        return false;
      };
      // elemento que passa do fim da sua seção
      for (const s of document.querySelectorAll('main > section, footer.closing')) {
        const sr = s.getBoundingClientRect();
        for (const e of s.querySelectorAll('*')) {
          const er = e.getBoundingClientRect();
          if (!er.height || getComputedStyle(e).position === 'fixed') continue;
          if (er.bottom > sr.bottom + 1) {
            out.push(`${label(s)}: ${label(e)} passa ${Math.round(er.bottom - sr.bottom)}px do fim`);
            break;
          }
        }
      }
      // texto cortado por um ancestral com overflow diferente de visible
      for (const e of document.querySelectorAll('h1,h2,h3,h4,p,dd,dt,a,button,li,th,td,blockquote,label,span')) {
        const er = e.getBoundingClientRect();
        if (!er.height || !(e.textContent || '').trim() || visuallyHidden(e)) continue;
        let a = e.parentElement;
        while (a && a !== document.body) {
          const cs = getComputedStyle(a);
          if (cs.overflowX !== 'visible' || cs.overflowY !== 'visible') {
            const ar = a.getBoundingClientRect();
            if (er.bottom > ar.bottom + 1 || er.right > ar.right + 1 || er.left < ar.left - 1 || er.top < ar.top - 1) {
              out.push(`cortado: "${(e.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 30)}" em ${label(a)}`);
            }
            break;
          }
          a = a.parentElement;
        }
      }
      return { out: [...new Set(out)], sw: document.documentElement.scrollWidth };
    });

    if (found.sw > w) problems.push(`rolagem lateral: ${found.sw}px em ${w}px`);
    problems.push(...found.out);
    const unique = [...new Set(problems)];
    failures += unique.length;
    console.log(`/${path} ${w}x${h}`, unique.length ? '\n   ' + unique.join('\n   ') : 'ok');
    await page.close();
  }
}

await browser.close();
if (failures) {
  console.error(`\n${failures} problema(s) encontrado(s).`);
  process.exit(1);
}
console.log('\nLayout ok em todas as páginas e tamanhos.');
