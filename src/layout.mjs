import { CONFIG, pages } from './pages.mjs';
import { icon } from './icons.mjs';

const NAV = ['home', 'about', 'areas', 'projects', 'partners', 'publications', 'join'];
const get = (id) => pages.find((p) => p.id === id);
const tel = (n) => 'tel:' + n.replace(/\s/g, '');
const esc = (s) => s.replace(/&(?!\w+;)/g, '&amp;').replace(/"/g, '&quot;');

export function layout(page, lang) {
  const t = (fr, en) => (lang === 'fr' ? fr : en);
  const base = lang === 'fr' ? '' : '../';
  const href = (id) => get(id).file[lang];
  const other = lang === 'fr' ? 'en/' + page.file.en : '../' + page.file.fr;
  const title = page.title[lang];
  const full = page.id === 'home' ? `RHDI — ${title}` : `${title} — RHDI`;
  const desc = page.desc[lang];
  const abs = (l) => `${CONFIG.url}/${l === 'en' ? 'en/' : ''}${page.file[l]}`;
  const navLink = (id) => `<li><a href="${href(id)}"${id === page.id ? ' aria-current="page"' : ''}>${get(id).nav[lang]}</a></li>`;
  const langLink = (l, name) => `<a href="${l === lang ? page.file[l] : other}" lang="${l}" hreflang="${l}"${l === lang ? ' aria-current="true"' : ''} title="${name}">${l.toUpperCase()}</a>`;
  const langs = langLink('fr', 'Français') + langLink('en', 'English');

  const hero = page.id === 'home' ? '' : `
<section class="page-hero"><div class="wrap">
  <nav class="crumbs" aria-label="${t('Fil d’Ariane', 'Breadcrumb')}"><a href="${href('home')}">${t('Accueil', 'Home')}</a><span aria-hidden="true">/</span><span aria-current="page">${title}</span></nav>
  <h1>${esc((page.h1 || page.title)[lang])}</h1>
  <p class="lead">${page.intro[lang]}</p>
</div></section>`;

  return `<!DOCTYPE html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(full)}</title>
<meta name="description" content="${esc(desc)}">
${CONFIG.preview ? '<meta name="robots" content="noindex, nofollow">\n' : ''}${CONFIG.url ? `<link rel="canonical" href="${abs(lang)}">
<link rel="alternate" hreflang="fr" href="${abs('fr')}">
<link rel="alternate" hreflang="en" href="${abs('en')}">
<link rel="alternate" hreflang="x-default" href="${abs('fr')}">
<meta property="og:url" content="${abs(lang)}">
<meta property="og:image" content="${CONFIG.url}/assets/icon.png">
` : ''}<meta property="og:type" content="website">
<meta property="og:site_name" content="RHDI">
<meta property="og:title" content="${esc(full)}">
<meta property="og:description" content="${esc(desc)}">
<meta name="theme-color" content="#0a2540">
<link rel="icon" type="image/png" href="${base}assets/icon.png">
<link rel="apple-touch-icon" href="${base}assets/icon.png">
<link rel="stylesheet" href="${base}assets/style.css">
<script src="${base}assets/main.js" defer></script>
</head>
<body>
<a class="skip" href="#contenu">${t('Aller au contenu', 'Skip to content')}</a>
<header>
<div class="topbar"><div class="wrap">
  <p>${CONFIG.preview ? `${icon('info')}<span>${t('Site en préparation — les informations sont publiées après validation par RHDI.', 'Site in preparation — information is published once validated by RHDI.')}</span>` : ''}</p>
  <div class="langs d-only" role="group" aria-label="${t('Langue', 'Language')}">${icon('globe')}${langs}</div>
</div></div>
<div class="header"><div class="wrap">
  <a class="brand" href="${href('home')}">
    <img src="${base}assets/emblem.webp" width="53" height="49" alt="">
    <span><b>RHDI</b><small lang="fr">Résilience Humanitaire et Développement Intégré</small></span>
  </a>
  <div class="langs m-only" role="group" aria-label="${t('Langue', 'Language')}">${langs}</div>
  <button class="burger" type="button" aria-expanded="false" aria-controls="menu" aria-label="Menu">${icon('menu')}${icon('x')}</button>
  <nav id="menu" class="nav" aria-label="${t('Navigation principale', 'Main navigation')}">
    <ul>${NAV.map(navLink).join('')}</ul>
    <a class="btn" href="${href('contact')}"${page.id === 'contact' ? ' aria-current="page"' : ''}>${t('Nous contacter', 'Contact us')}</a>
  </nav>
</div></div>
</header>
<main id="contenu" tabindex="-1">${hero}${page.body({ t, lang, href, base, tel })}</main>
<footer class="footer"><div class="wrap">
  <div class="foot-top">
    <div class="foot-brand">
      <div><span class="tile"><img src="${base}assets/emblem.webp" width="44" height="41" alt="" loading="lazy"></span><span><b>RHDI</b><small lang="fr">Résilience Humanitaire et Développement Intégré</small></span></div>
      <p>${t('Organisation communautaire à but non lucratif de portée nationale, Tchad.', 'Community-based non-profit organization with national scope, Chad.')}</p>
    </div>
    <div><h2>${t('Organisation', 'Organization')}</h2><ul>${['about', 'areas', 'projects', 'partners'].map((i) => `<li><a href="${href(i)}">${(get(i).foot || get(i).nav)[lang]}</a></li>`).join('')}</ul></div>
    <div><h2>${t('Ressources', 'Resources')}</h2><ul><li><a href="${href('publications')}">Publications</a></li><li><a href="${href('publications')}#actualites">${t('Actualités', 'News')}</a></li><li><a href="${href('join')}">${t('Nous rejoindre', 'Get involved')}</a></li><li><a href="${href('contact')}">Contact</a></li></ul></div>
    <div><h2>Contact</h2><ul><li><a href="mailto:${CONFIG.email}">${CONFIG.email}</a></li>${CONFIG.phones.map((n) => `<li><a href="${tel(n)}">${n}</a></li>`).join('')}</ul></div>
  </div>
  <div class="foot-end">
    <p>© 2026 RHDI.${CONFIG.preview ? t(' Contenu soumis à validation par les représentants autorisés de RHDI.', ' Content subject to validation by RHDI’s authorized representatives.') : ''}</p>
    <ul><li><a href="${href('legal')}">${t('Mentions légales', 'Legal notice')}</a></li><li><a href="${href('privacy')}">${t('Politique de confidentialité', 'Privacy policy')}</a></li><li><a href="${other}" lang="${t('en', 'fr')}" hreflang="${t('en', 'fr')}">${t('English', 'Français')}</a></li></ul>
  </div>
</div></footer>
</body>
</html>
`;
}
