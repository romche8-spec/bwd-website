// Static site generator: node build.mjs -> dist/. No dependencies.
// PREVIEW=1 writes explicit index.html links and no form endpoint, for sharing a preview outside Netlify.
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { dirname, posix } from 'node:path';
import * as c from './src/content.mjs';

const OUT = process.env.OUT || 'dist';
const PREVIEW = process.env.PREVIEW === '1';
const LANGS = ['fr', 'en'];

rmSync(OUT, { recursive: true, force: true });
mkdirSync(`${OUT}/assets`, { recursive: true });
cpSync('src/assets', `${OUT}/assets`, { recursive: true });
const hashed = (name) => {
  const body = readFileSync(`src/${name}`);
  const [base, ext] = name.split('.');
  const file = `assets/${base}.${createHash('sha256').update(body).digest('hex').slice(0, 10)}.${ext}`;
  writeFileSync(`${OUT}/${file}`, body);
  return file;
};
const CSS = hashed('site.css');
const JS = hashed('site.js');

const esc = (s) => String(s).replace(/[&<>"]/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[ch]);
// French typography: no-break space before double punctuation and the dollar sign.
const typo = (s, lang) => (lang === 'fr' ? s.replace(/ ([:;?!$])/g, '\u00a0$1').replace(/(\d) (\d{3})/g, '$1\u00a0$2') : s);

const paths = {
  home: { fr: '', en: 'en/' },
  privacy: { fr: `${c.privacy.slug.fr}/`, en: `en/${c.privacy.slug.en}/` },
  thanks: { fr: 'merci/', en: 'en/thank-you/' },
};
for (const s of c.services) paths[s.id] = { fr: `${s.slug.fr}/`, en: `en/${s.slug.en}/` };

const wa = (text) => `https://wa.me/${c.WA}?text=${encodeURIComponent(text)}`;
const waIcon = '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" d="M20.5 11.6a8.5 8.5 0 0 1-12.6 7.4L3.2 20.4l1.4-4.6a8.5 8.5 0 1 1 15.9-4.2Z"/><path fill="currentColor" d="M8.7 7.6c-.7.6-1 1.4-.7 2.4.7 2.500 3.500 5.300 6 6 1 .3 1.800 0 2.400-.7l.5-1.100-2.300-1.300-1 1c-1.500-.6-2.600-1.700-3.200-3.200l1-1-1.300-2.400-1.400.3Z"/></svg>';

function page({ key, lang, title, desc, main, schema = [], noindex = false, absolute = false }) {
  const other = lang === 'fr' ? 'en' : 'fr';
  const here = key ? paths[key][lang] : '';
  const T = (o) => esc(typo(o[lang], lang));
  // Relative links keep the site portable; the 404 page is served at any depth so it needs absolute ones.
  const asset = (f) => (absolute ? `/${f}` : posix.relative(here || '.', f) || f);
  const url = (k, l = lang, hash = '') => {
    if (absolute) return `/${paths[k][l]}${hash}`;
    if (k === key && l === lang && hash) return hash;
    const rel = posix.relative(here || '.', paths[k][l] || '.');
    return `${rel ? `${rel}/` : './'}${PREVIEW ? 'index.html' : ''}${hash}`;
  };
  const ctx = { lang, T, asset, url };
  const abs = (l) => `${c.SITE}/${key ? paths[key][l] : ''}`;
  const briefHash = c.services.some((s) => s.id === key) || key === 'home' ? '#contact' : null;
  const briefUrl = briefHash || url('home', lang, '#contact');
  const nav = [['navServices', '#services'], ['navMethod', '#approach'], ['navWork', '#work'], ['navFaq', '#faq']]
    .map(([k, h]) => `<a href="${url('home', lang, h)}">${T(c.ui[k])}</a>`).join('');

  return `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${T(title)}</title>
<meta name="description" content="${T(desc)}">
<meta name="theme-color" content="#001348">
${noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${abs(lang)}">
<link rel="alternate" hreflang="fr" href="${abs('fr')}">
<link rel="alternate" hreflang="en" href="${abs('en')}">
<link rel="alternate" hreflang="x-default" href="${abs('fr')}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Berlin Wall Digital">
<meta property="og:locale" content="${lang === 'fr' ? 'fr_CD' : 'en_GB'}">
<meta property="og:title" content="${T(title)}">
<meta property="og:description" content="${T(desc)}">
<meta property="og:url" content="${abs(lang)}">
<meta property="og:image" content="${c.SITE}/assets/social-preview.jpg">
<meta name="twitter:card" content="summary_large_image">`}
<link rel="icon" type="image/png" href="${asset('assets/favicon.png')}">
<link rel="apple-touch-icon" href="${asset('assets/apple-touch-icon.png')}">
<link rel="preload" as="font" type="font/woff2" href="${asset('assets/archivo.woff2')}" crossorigin>
<link rel="stylesheet" href="${asset(CSS)}">
<script src="${asset(JS)}" defer></script>
${schema.map((s) => `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', ...s }).replace(/</g, '\\u003c')}</script>`).join('\n')}
</head>
<body>
<a class="skip" href="#main">${T(c.ui.skip)}</a>
<header class="top">
<div class="wrap top-row">
<a class="logo" href="${url('home')}"><img src="${asset('assets/logo-dark.webp')}" alt="Berlin Wall Digital" width="154" height="45"></a>
<button class="menu-btn" type="button" aria-expanded="false" aria-controls="nav" hidden>${T(c.ui.menu)}</button>
<nav id="nav" class="nav" aria-label="${T(c.ui.menu)}">${nav}<a href="${url(key || 'home', other)}" lang="${other}" hreflang="${other}">${esc(c.ui.otherLang[lang])}</a><a class="btn btn-cyan" href="${briefUrl}">${T(c.ui.brief)}</a></nav>
</div>
</header>
<main id="main">
${main(ctx)}
</main>
<footer class="foot">
<div class="wrap foot-grid">
<div><p class="slogan">${T(c.ui.slogan)}</p></div>
<div><h2>${T(c.ui.contact)}</h2><p><a href="${wa(typo(c.ui.waHello[lang], lang))}" target="_blank" rel="noopener">WhatsApp ${c.PHONE}</a><br>${T(c.ui.city)}</p></div>
<div><h2>${T(c.ui.navServices)}</h2><ul>${c.services.map((s) => `<li><a href="${url(s.id)}">${T(s.name)}</a></li>`).join('')}</ul></div>
<div><h2>${T(c.ui.follow)}</h2><ul>${c.social.map(([n, u]) => `<li><a href="${esc(u)}" target="_blank" rel="noopener">${n}</a></li>`).join('')}</ul></div>
</div>
<div class="wrap foot-end"><span>© ${new Date().getFullYear()} Berlin Wall Digital. ${T(c.ui.rights)}</span><a href="${url('privacy')}">${T(c.privacy.title)}</a></div>
</footer>
<div class="bar"><a class="btn btn-cyan" href="${briefUrl}">${T(c.ui.brief)}</a><a class="btn btn-line" href="${wa(typo(c.ui.waHello[lang], lang))}" target="_blank" rel="noopener">${waIcon}WhatsApp</a></div>
</body>
</html>
`;
}

const waButton = ({ T, lang }, cls = 'btn-line') => `<a class="btn ${cls}" href="${wa(typo(c.ui.waHello[lang], lang))}" target="_blank" rel="noopener">${waIcon}${T(c.ui.whatsapp)}</a>`;

const faqBlock = ({ T }, title, items) => `<section class="section" id="faq"><div class="wrap split"><h2>${T(title)}</h2><div class="faq">${items.map(([q, a]) => `<details><summary>${T(q)}</summary><p>${T(a)}</p></details>`).join('')}</div></div></section>`;

function briefForm(ctx, selected) {
  const { T, lang, url } = ctx;
  const f = c.form;
  const radio = (name, value, label, checked) => `<label class="pick"><input type="radio" name="${name}" value="${esc(value)}"${checked ? ' checked' : ''}><span>${label}</span></label>`;
  const say = { stepOf: f.stepOf, errService: f.errService, errName: f.errName, errPhone: f.errPhone, errEmail: f.errEmail, hello: f.msgHello, copied: f.copied, copy: f.copy };
  const strings = { wa: c.WA, colon: lang === 'fr' ? '\u00a0: ' : ': ' };
  for (const [k, v] of Object.entries(say)) strings[k] = typo(v[lang], lang);
  strings.msg = Object.fromEntries(Object.entries(f.msg).map(([k, v]) => [k, v[lang]]));
  const field = (name, label, attrs, err) => `<div class="field"><label for="f-${name}">${T(label)}</label><input id="f-${name}" name="${name}" ${attrs}${err ? ` aria-describedby="e-${name}"` : ''}>${err ? `<p class="err" id="e-${name}" hidden></p>` : ''}</div>`;
  const val = (o) => esc(typo(o[lang], lang));
  return `<section class="contact" id="contact"><div class="wrap contact-grid">
<div class="contact-side"><h2>${T(f.title)}</h2><p>${T(f.intro)}</p><p class="direct">${T(f.direct)}</p>${waButton(ctx)}<p class="num">${c.PHONE}</p></div>
<form class="brief" name="projet" method="POST" action="${PREVIEW ? '' : `/${paths.thanks[lang]}`}" data-netlify="true" netlify-honeypot="website-url" data-strings="${esc(JSON.stringify(strings))}">
<input type="hidden" name="form-name" value="projet"><input type="hidden" name="language" value="${lang}">
<p class="trap" aria-hidden="true"><label>Website <input name="website-url" tabindex="-1" autocomplete="off"></label></p>
<p class="progress" aria-live="polite" hidden></p>
<fieldset class="step"><legend tabindex="-1">${T(f.q1)}</legend><div class="picks">${c.services.map((s) => radio('service', typo(s.name[lang], lang), T(s.name), s.id === selected)).join('')}${radio('service', typo(f.other[lang], lang), T(f.other))}</div><p class="err" id="e-service" role="alert" hidden></p></fieldset>
<fieldset class="step"><legend tabindex="-1">${T(f.q2)}</legend>
<div role="radiogroup" aria-labelledby="l-budget"><p class="sub" id="l-budget">${T(f.budget)}</p><div class="picks picks-s">${f.budgets.map((b, i) => radio('budget', typo(b[lang], lang), val(b), i === 0)).join('')}</div></div>
<div role="radiogroup" aria-labelledby="l-when"><p class="sub" id="l-when">${T(f.when)}</p><div class="picks picks-s">${f.whens.map((b, i) => radio('when', typo(b[lang], lang), val(b), i === 0)).join('')}</div></div>
<div class="field"><label for="f-details">${T(f.details)}</label><textarea id="f-details" name="details" rows="3" maxlength="1000" aria-describedby="h-details"></textarea><p class="hint" id="h-details">${T(f.detailsHint)}</p></div></fieldset>
<fieldset class="step"><legend tabindex="-1">${T(f.q3)}</legend>
${field('name', f.name, 'autocomplete="name" maxlength="100" required', true)}
${field('phone', f.phone, 'type="tel" inputmode="tel" autocomplete="tel" maxlength="30" required', true)}
${field('organization', f.org, 'autocomplete="organization" maxlength="120"')}
${field('email', f.email, 'type="email" autocomplete="email" maxlength="160"', true)}
<p class="hint">${T(f.consent)} <a href="${url('privacy')}">${T(f.more)}</a></p></fieldset>
<div class="moves"><button type="button" class="btn btn-ghost" data-back hidden>${T(f.back)}</button><button type="button" class="btn btn-blue" data-next hidden>${T(f.next)}</button><button type="submit" class="btn btn-blue" data-send>${waIcon}${T(f.send)}</button></div>
<div class="done" hidden><h3 tabindex="-1">${T(f.doneTitle)}</h3><p>${T(f.doneText)}</p><p class="saved" role="status" hidden>${T(f.doneSaved)}</p><pre></pre><div class="moves"><a class="btn btn-blue" data-open href="https://wa.me/${c.WA}" target="_blank" rel="noopener">${waIcon}${T(f.open)}</a><button type="button" class="btn btn-ghost" data-copy>${T(f.copy)}</button><button type="button" class="btn btn-ghost" data-edit>${T(f.edit)}</button></div></div>
</form></div></section>`;
}

const org = {
  '@type': 'ProfessionalService', '@id': `${c.SITE}/#bwd`, name: 'Berlin Wall Digital', alternateName: 'BWD', url: `${c.SITE}/`,
  image: `${c.SITE}/assets/social-preview.jpg`, telephone: '+243802782884',
  address: { '@type': 'PostalAddress', addressLocality: 'Kinshasa', addressCountry: 'CD' },
  availableLanguage: ['fr', 'en'], sameAs: c.social.map(([, u]) => u),
};

const homeMain = (ctx) => {
  const { T, asset, url } = ctx;
  const h = c.home;
  return `<section class="hero"><div class="hero-text"><h1>${T(h.h1)}</h1><p>${T(h.lead)}</p><div class="actions"><a class="btn btn-cyan" href="#contact">${T(c.ui.brief)}</a>${waButton(ctx)}</div></div>
<div class="breach"><img src="${asset('assets/hero-1032.webp')}" srcset="${asset('assets/hero-640.webp')} 640w, ${asset('assets/hero-1032.webp')} 1032w" sizes="(max-width: 900px) 100vw, 56vw" width="1032" height="941" alt="${T(h.heroAlt)}" fetchpriority="high"><div class="slabs" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div></div></section>
<section class="section" id="services"><div class="wrap"><h2>${T(h.servicesTitle)}</h2></div><div class="wall">${c.services.map((s) => `<a class="block" href="${url(s.id)}"><h3>${T(s.name)}</h3><p>${T(s.short)}</p></a>`).join('')}</div></section>
<section class="section method" id="approach"><div class="wrap"><h2>${T(h.methodTitle)}</h2><ol class="steps">${h.steps.map(([a, b]) => `<li><h3>${T(a)}</h3><p>${T(b)}</p></li>`).join('')}</ol></div></section>
<section class="section" id="work"><div class="wrap"><h2>${T(h.workTitle)}</h2><div class="work">${h.work.map((w) => `<article>${w.img ? `<img src="${asset(`assets/${w.img}`)}" width="1280" height="800" loading="lazy" alt="${T(w.alt)}">` : ''}<div><h3>${esc(w.name)}</h3><p>${T(w.text)}</p><a href="${w.url}" target="_blank" rel="noopener" aria-label="${T(h.visit)} ${esc(w.name)}">${T(h.visit)}</a></div></article>`).join('')}</div></div></section>
<section class="section sectors" id="about"><div class="wrap split"><h2>${T(h.forTitle)}</h2><dl>${h.sectors.map(([a, b]) => `<div><dt>${T(a)}</dt><dd>${T(b)}</dd></div>`).join('')}</dl></div></section>
${faqBlock(ctx, h.faqTitle, h.faq)}
${briefForm(ctx)}`;
};

const serviceMain = (s) => (ctx) => {
  const { T, url } = ctx;
  return `<section class="page-hero"><div class="wrap"><nav class="crumb" aria-label="${T(c.ui.navServices)}"><a href="${url('home')}">${T(c.ui.home)}</a> / <span aria-current="page">${T(s.name)}</span></nav><h1>${T(s.h1)}</h1><p>${T(s.lead)}</p><div class="actions"><a class="btn btn-cyan" href="#contact">${T(c.ui.brief)}</a>${waButton(ctx)}</div></div></section>
<section class="section"><div class="wrap split"><h2>${T(c.service.getTitle)}</h2><dl>${s.get.map(([a, b]) => `<div><dt>${T(a)}</dt><dd>${T(b)}</dd></div>`).join('')}</dl></div></section>
<section class="section method"><div class="wrap"><h2>${T(c.home.methodTitle)}</h2><ol class="steps">${c.home.steps.map(([a, b]) => `<li><h3>${T(a)}</h3><p>${T(b)}</p></li>`).join('')}</ol></div></section>
${faqBlock(ctx, c.service.faqTitle, [...s.faq, c.home.faq[0]])}
${briefForm(ctx, s.id)}
<section class="section"><div class="wrap split"><h2>${T(c.service.others)}</h2><ul class="others">${c.services.filter((o) => o !== s).map((o) => `<li><a href="${url(o.id)}">${T(o.name)}</a></li>`).join('')}</ul></div></section>`;
};

const write = (file, html) => { mkdirSync(dirname(`${OUT}/${file}`), { recursive: true }); writeFileSync(`${OUT}/${file}`, html); };
const faqSchema = (items, lang) => ({ '@type': 'FAQPage', mainEntity: items.map(([q, a]) => ({ '@type': 'Question', name: q[lang], acceptedAnswer: { '@type': 'Answer', text: a[lang] } })) });

for (const lang of LANGS) {
  write(`${paths.home[lang]}index.html`, page({ key: 'home', lang, title: c.home.title, desc: c.home.desc, main: homeMain, schema: [org, faqSchema(c.home.faq, lang)] }));
  for (const s of c.services) {
    const title = { fr: `${s.name.fr} à Kinshasa | Berlin Wall Digital`, en: `${s.name.en} in Kinshasa | Berlin Wall Digital` };
    write(`${paths[s.id][lang]}index.html`, page({ key: s.id, lang, title, desc: s.short, main: serviceMain(s), schema: [{ '@type': 'Service', name: s.name[lang], description: s.short[lang], provider: org, url: `${c.SITE}/${paths[s.id][lang]}` }, faqSchema(s.faq, lang)] }));
  }
  const plain = (title, body) => (ctx) => `<section class="page-hero"><div class="wrap"><h1>${ctx.T(title)}</h1>${body(ctx)}</div></section>`;
  const p = c.privacy;
  write(`${paths.privacy[lang]}index.html`, page({ key: 'privacy', lang, title: { fr: `${p.title.fr} | Berlin Wall Digital`, en: `${p.title.en} | Berlin Wall Digital` }, desc: p.desc, main: (ctx) => `${plain(p.title, () => `<p>${ctx.T(p.desc)}</p>`)(ctx)}<section class="section"><div class="wrap prose">${p.body.map(([a, b]) => `<h2>${ctx.T(a)}</h2><p>${ctx.T(b)}</p>`).join('')}</div></section>` }));
  write(`${paths.thanks[lang]}index.html`, page({ key: 'thanks', lang, noindex: true, title: c.thanks.title, desc: c.thanks.text, main: plain(c.thanks.title, (ctx) => `<p>${ctx.T(c.thanks.text)}</p><div class="actions">${waButton(ctx, 'btn-cyan')}</div>`) }));
}
write('404.html', page({ key: null, lang: 'fr', noindex: true, absolute: true, title: c.missing.title, desc: c.missing.text, main: (ctx) => `<section class="page-hero"><div class="wrap"><h1>${ctx.T(c.missing.title)}</h1><p>${ctx.T(c.missing.text)}</p><p lang="en">${c.missing.title.en}. ${c.missing.text.en}</p><div class="actions"><a class="btn btn-cyan" href="/">${ctx.T(c.ui.home)}</a>${waButton(ctx)}</div></div></section>` }));

const indexed = Object.entries(paths).filter(([k]) => k !== 'thanks').map(([, p]) => p);
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${indexed.flatMap((p) => LANGS.map((l) => `<url><loc>${c.SITE}/${p[l]}</loc>${LANGS.map((x) => `<xhtml:link rel="alternate" hreflang="${x}" href="${c.SITE}/${p[x]}"/>`).join('')}</url>`)).join('\n')}\n</urlset>\n`);
write('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${c.SITE}/sitemap.xml\n`);
console.log(`Built ${LANGS.length * (c.services.length + 3) + 1} pages into ${OUT}/`);
