// Génère le site : node build.mjs  ->  dossier site/
import { cpSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { CONFIG, pages } from './src/pages.mjs';
import { layout } from './src/layout.mjs';

const root = new URL('.', import.meta.url);
const out = new URL('site/', root);
mkdirSync(out, { recursive: true });
for (const f of readdirSync(out)) if (f === 'assets' || f === 'en' || /\.(html|xml|txt)$/.test(f)) rmSync(new URL(f, out), { recursive: true });
mkdirSync(new URL('en/', out));
cpSync(new URL('src/assets/', root), new URL('assets/', out), { recursive: true });
const css = new URL('assets/style.css', out);
writeFileSync(css, readFileSync(css, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '').replace(/\n\s*/g, '').replace(/;}/g, '}'));

const urls = [];
for (const lang of ['fr', 'en']) {
  for (const page of pages) {
    let html = layout(page, lang);
    // espaces insécables de la typographie française
    if (lang === 'fr') html = html.replace(/ ([:;?!])(?=[\s<])/g, '\u00a0$1');
    const path = (lang === 'en' ? 'en/' : '') + page.file[lang];
    writeFileSync(new URL(path, out), html);
    urls.push(path);
  }
}
writeFileSync(new URL('robots.txt', out), CONFIG.preview ? 'User-agent: *\nDisallow: /\n'
  : `User-agent: *\nAllow: /\n${CONFIG.url ? `Sitemap: ${CONFIG.url}/sitemap.xml\n` : ''}`);
if (CONFIG.url) writeFileSync(new URL('sitemap.xml', out), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `<url><loc>${CONFIG.url}/${u}</loc></url>`).join('\n')}\n</urlset>\n`);
console.log(`${urls.length} pages`);
