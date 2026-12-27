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
cpSync('src/root', OUT, { recursive: true }); // served unchanged at the site root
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
for (const s of [...c.services, ...c.guides, { id: 'about', slug: c.about.slug }]) paths[s.id] = { fr: `${s.slug.fr}/`, en: `en/${s.slug.en}/` };
paths.congolaise = { fr: `${c.congolaise.slug.fr}/`, en: `${c.congolaise.slug.en}/` };

const wa = (text) => `https://wa.me/${c.WA}?text=${encodeURIComponent(text)}`;
const waIcon = '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" d="M20.5 11.6a8.5 8.5 0 0 1-12.6 7.4L3.2 20.4l1.4-4.6a8.5 8.5 0 1 1 15.9-4.2Z"/><path fill="currentColor" d="M8.7 7.6c-.7.6-1 1.4-.7 2.4.7 2.500 3.500 5.300 6 6 1 .3 1.800 0 2.400-.7l.5-1.100-2.300-1.300-1 1c-1.500-.6-2.600-1.700-3.200-3.200l1-1-1.300-2.400-1.400.3Z"/></svg>';

// Relative links keep the site portable; the 404 page is served at any depth so it needs absolute ones.
function linker(key, lang, absolute = false) {
  const here = key ? paths[key][lang] : '';
  const asset = (f) => (absolute ? `/${f}` : posix.relative(here || '.', f) || f);
  const url = (k, l = lang, hash = '') => {
    if (absolute) return `/${paths[k][l]}${hash}`;
    if (k === key && l === lang && hash) return hash;
    const rel = posix.relative(here || '.', paths[k][l] || '.');
    return `${rel ? `${rel}/` : './'}${PREVIEW ? 'index.html' : ''}${hash}`;
  };
  return { asset, url };
}

function page({ key, lang, title, desc, main, schema = [], noindex = false, absolute = false }) {
  const other = lang === 'fr' ? 'en' : 'fr';
  const T = (o) => esc(typo(o[lang], lang));
  const { asset, url } = linker(key, lang, absolute);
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
<div><h2>${T(c.ui.contact)}</h2><p><a href="${wa(typo(c.ui.waHello[lang], lang))}" target="_blank" rel="noopener">WhatsApp <span class="tel">${c.PHONE}</span></a><br>${T(c.ui.city)}<br><a href="${url('about')}">${T(c.about.name)}</a></p></div>
<div><h2>${T(c.ui.navServices)}</h2><ul>${c.services.map((s) => `<li><a href="${url(s.id)}">${T(s.name)}</a></li>`).join('')}</ul></div>
<div><h2>${T(c.ui.guides)}</h2><ul>${c.guides.map((g) => `<li><a href="${url(g.id)}">${T(g.name)}</a></li>`).join('')}</ul></div>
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

const ORG = `${c.SITE}/#bwd`;
const orgRef = { '@id': ORG };
const org = (lang) => ({
  '@type': 'ProfessionalService', '@id': ORG, name: 'Berlin Wall Digital', alternateName: 'BWD', url: `${c.SITE}/`, description: c.about.desc[lang],
  logo: `${c.SITE}/assets/apple-touch-icon.png`, image: `${c.SITE}/assets/social-preview.jpg`, telephone: `+${c.WA}`, slogan: c.ui.slogan[lang],
  address: { '@type': 'PostalAddress', addressLocality: 'Kinshasa', addressCountry: 'CD' },
  areaServed: [{ '@type': 'City', name: 'Kinshasa' }, { '@type': 'Country', name: c.ui.country[lang] }],
  knowsLanguage: LANGS, sameAs: c.social.map(([, u]) => u),
  contactPoint: { '@type': 'ContactPoint', contactType: 'sales', telephone: `+${c.WA}`, url: `https://wa.me/${c.WA}`, availableLanguage: LANGS },
  makesOffer: c.services.map((s) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: s.name[lang], url: `${c.SITE}/${paths[s.id][lang]}` } })),
});
const crumbs = (lang, key, name) => ({ '@type': 'BreadcrumbList', itemListElement: [[c.ui.home[lang], 'home'], [name, key]].map(([n, k], i) => ({ '@type': 'ListItem', position: i + 1, name: n, item: `${c.SITE}/${paths[k][lang]}` })) });
const crumbNav = ({ T, url }, name) => `<nav class="crumb" aria-label="${T(c.ui.navServices)}"><a href="${url('home')}">${T(c.ui.home)}</a> / <span aria-current="page">${T(name)}</span></nav>`;
const linkList = ({ T, url }, title, items) => `<section class="section"><div class="wrap split"><h2>${T(title)}</h2><ul class="others">${items.map((o) => `<li><a href="${url(o.id)}">${T(o.name)}</a></li>`).join('')}</ul></div></section>`;

const homeMain = (ctx) => {
  const { T, asset, url } = ctx;
  const h = c.home;
  return `<section class="hero"><div class="hero-text"><h1>${T(h.h1)}</h1><p>${T(h.lead)}</p><div class="actions"><a class="btn btn-cyan" href="#contact">${T(c.ui.brief)}</a>${waButton(ctx)}</div></div>
<div class="breach"><img src="${asset('assets/hero-1032.webp')}" srcset="${asset('assets/hero-640.webp')} 640w, ${asset('assets/hero-1032.webp')} 1032w" sizes="(max-width: 900px) 100vw, 56vw" width="1032" height="941" alt="${T(h.heroAlt)}" fetchpriority="high"><div class="slabs" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div></div></section>
<section class="section" id="services"><div class="wrap"><h2>${T(h.servicesTitle)}</h2></div><div class="wall">${c.services.map((s) => `<a class="block" href="${url(s.id)}"><h3>${T(s.name)}</h3><p>${T(s.short)}</p></a>`).join('')}</div></section>
<section class="section method" id="approach"><div class="wrap"><h2>${T(h.methodTitle)}</h2><ol class="steps">${h.steps.map(([a, b]) => `<li><h3>${T(a)}</h3><p>${T(b)}</p></li>`).join('')}</ol></div></section>
<section class="section" id="work"><div class="wrap"><h2>${T(h.workTitle)}</h2><div class="work">${h.work.map((w) => `<article${w.img ? ' class="shot"' : ''}>${w.img ? `<img src="${asset(`assets/${w.img}`)}" width="1280" height="800" loading="lazy" alt="${T(w.alt)}">` : ''}<div><h3>${esc(w.name)}</h3><p>${T(w.text)}</p>${w.page ? `<a href="${url(w.page)}">${T(h.visitNew)}</a> ` : ''}<a href="${w.url}" target="_blank" rel="noopener" aria-label="${T(w.page ? h.visitCurrent : h.visit)} ${esc(w.name)}">${T(w.page ? h.visitCurrent : h.visit)}</a></div></article>`).join('')}</div></div></section>
<section class="section sectors" id="about"><div class="wrap split"><h2>${T(h.forTitle)}</h2><dl>${h.sectors.map(([a, b]) => `<div><dt>${T(a)}</dt><dd>${T(b)}</dd></div>`).join('')}</dl></div></section>
${faqBlock(ctx, h.faqTitle, h.faq)}
${linkList(ctx, c.guidesUi.title, c.guides)}
${briefForm(ctx)}`;
};

const serviceMain = (s) => (ctx) => {
  const { T } = ctx;
  return `<section class="page-hero"><div class="wrap">${crumbNav(ctx, s.name)}<h1>${T(s.h1)}</h1><p>${T(s.lead)}</p><div class="actions"><a class="btn btn-cyan" href="#contact">${T(c.ui.brief)}</a>${waButton(ctx)}</div></div></section>
<section class="section"><div class="wrap split"><h2>${T(c.service.getTitle)}</h2><dl>${s.get.map(([a, b]) => `<div><dt>${T(a)}</dt><dd>${T(b)}</dd></div>`).join('')}</dl></div></section>
<section class="section method"><div class="wrap"><h2>${T(c.home.methodTitle)}</h2><ol class="steps">${c.home.steps.map(([a, b]) => `<li><h3>${T(a)}</h3><p>${T(b)}</p></li>`).join('')}</ol></div></section>
${faqBlock(ctx, c.service.faqTitle, [...s.faq, c.home.faq[0]])}
${briefForm(ctx, s.id)}
${linkList(ctx, c.service.others, c.services.filter((o) => o !== s))}`;
};

const guideMain = (g) => (ctx) => {
  const { T, lang } = ctx;
  const date = new Date(g.date).toLocaleDateString(lang === 'fr' ? 'fr-FR' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
  const body = (b) => (Array.isArray(b) ? `<ul>${b.map((x) => `<li>${T(x)}</li>`).join('')}</ul>` : `<p>${T(b)}</p>`);
  return `<article><section class="page-hero"><div class="wrap">${crumbNav(ctx, c.ui.guides)}<h1>${T(g.name)}</h1><p>${T(g.lead)}</p></div></section>
<section class="section"><div class="wrap prose">${g.body.map(([h, b]) => `<h2>${T(h)}</h2>${body(b)}`).join('')}<p class="hint">${T(c.guidesUi.updated)} <time datetime="${g.date}">${date}</time></p><div class="actions"><a class="btn btn-blue" href="${ctx.url('home', lang, '#contact')}">${T(c.ui.brief)}</a></div></div></section></article>
${linkList(ctx, c.guidesUi.service, c.services.filter((s) => s.id === g.service))}
${linkList(ctx, c.guidesUi.more, c.guides.filter((o) => o !== g))}`;
};

const aboutMain = (ctx) => {
  const { T, lang } = ctx;
  const a = c.about;
  return `<section class="page-hero"><div class="wrap">${crumbNav(ctx, a.name)}<h1>${T(a.h1)}</h1><p>${T(a.lead)}</p><div class="actions"><a class="btn btn-cyan" href="${ctx.url('home', lang, '#contact')}">${T(c.ui.brief)}</a>${waButton(ctx)}</div></div></section>
<section class="section"><div class="wrap split"><h2>${T(a.factsTitle)}</h2><dl>${a.facts.map(([k, v]) => `<div><dt>${T(k)}</dt><dd>${T(v)}</dd></div>`).join('')}</dl></div></section>
<section class="section sectors"><div class="wrap split"><h2>${T(a.howTitle)}</h2><div class="stack">${a.how.map((p) => `<p>${T(p)}</p>`).join('')}</div></div></section>
${linkList(ctx, c.ui.navServices, c.services)}`;
};

// La Congolaise: a client site with its own header, footer and contacts. It stays out of search results so it does not compete with the official site.
function clientPage(lang) {
  const k = c.congolaise;
  const other = lang === 'fr' ? 'en' : 'fr';
  const { asset, url } = linker('congolaise', lang);
  const T = (o) => esc(typo(o[lang], lang));
  const chat = (text) => `https://wa.me/${k.wa}?text=${encodeURIComponent(text)}`;
  const hello = chat(typo(k.hello[lang], lang));
  const waLink = (cls, label) => `<a class="btn ${cls}" href="${hello}" target="_blank" rel="noopener">${waIcon}${label}</a>`;
  const rows = (items) => `<dl>${items.map(([a, b]) => `<div><dt>${T(a)}</dt><dd>${T(b)}</dd></div>`).join('')}</dl>`;
  return `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${T(k.title)}</title>
<meta name="description" content="${T(k.desc)}">
<meta name="theme-color" content="#001348">
<meta name="robots" content="noindex">
<link rel="icon" type="image/webp" href="${asset('assets/lc-logo.webp')}">
<link rel="preload" as="font" type="font/woff2" href="${asset('assets/archivo.woff2')}" crossorigin>
<link rel="stylesheet" href="${asset(CSS)}">
<script src="${asset(JS)}" defer></script>
</head>
<body class="client">
<a class="skip" href="#main">${T(c.ui.skip)}</a>
<div class="strip"><div class="wrap"><span>${T(k.strip)}</span><span><a href="${url('home', lang, '#work')}">${T(k.stripBack)}</a><a href="${k.official}" target="_blank" rel="noopener">${T(k.stripOfficial)}</a></span></div></div>
<header class="top">
<div class="wrap top-row">
<a class="logo" href="#main"><img src="${asset('assets/lc-logo.webp')}" alt="" width="62" height="55"><span>La Congolaise<small>RDC SARL</small></span></a>
<button class="menu-btn" type="button" aria-expanded="false" aria-controls="nav" hidden>${T(c.ui.menu)}</button>
<nav id="nav" class="nav" aria-label="${T(c.ui.menu)}">${k.nav.map(([h, n]) => `<a href="${h}">${T(n)}</a>`).join('')}<a href="${url('congolaise', other)}" lang="${other}" hreflang="${other}">${esc(c.ui.otherLang[lang])}</a><a class="btn btn-cyan" href="#contact">${T(k.cta)}</a></nav>
</div>
</header>
<main id="main">
<section class="hero"><div class="hero-text"><h1>${T(k.h1)}</h1><p>${T(k.lead)}</p><div class="actions"><a class="btn btn-cyan" href="#contact">${T(k.cta)}</a>${waLink('btn-line', T(k.talk))}</div></div>
<div class="breach"><img src="${asset('assets/lc-presentation.webp')}" width="1000" height="563" alt="${T(k.heroAlt)}" fetchpriority="high"><div class="slabs" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div></div></section>
<section class="section" id="apropos"><div class="wrap split"><h2>${T(k.aboutTitle)}</h2>${rows(k.about)}</div></section>
<section id="services"><div class="wrap"><h2>${T(k.divisionsTitle)}</h2></div><div class="wall">${k.divisions.map(([n, d]) => `<a class="block" href="${chat(`${typo(k.askAbout[lang], lang)} ${n[lang]}`)}" target="_blank" rel="noopener"><h3>${T(n)}</h3><p>${T(d)}</p></a>`).join('')}</div></section>
<section class="section"><div class="wrap split"><h2>${T(k.fieldTitle)}</h2>${rows(k.field)}</div></section>
<section class="section method" id="produits"><div class="wrap"><h2>${T(k.productTitle)}</h2><p class="intro">${T(k.productLead)}</p><ul class="trio">${k.product.map(([a, b]) => `<li><h3>${T(a)}</h3><p>${T(b)}</p></li>`).join('')}</ul></div></section>
<section class="section" id="evenements"><div class="wrap event"><img src="${asset('assets/lc-forum.webp')}" width="1064" height="798" loading="lazy" alt="${T(k.eventAlt)}"><div><h2>${T(k.eventTitle)}</h2><p>${T(k.event)}</p></div></div></section>
<section class="voice"><figure class="wrap"><blockquote>${T(k.quote)}</blockquote><figcaption><strong>${esc(k.quoteName)}</strong><br>${T(k.quoteRole)}</figcaption></figure></section>
<section class="contact" id="contact"><div class="wrap contact-grid"><div class="contact-side"><h2>${T(k.contactTitle)}</h2><p>${T(k.contactLead)}</p><div class="actions">${waLink('btn-cyan', 'WhatsApp')}</div></div>
<dl><div><dt>${T(k.phoneLabel)}</dt><dd><a class="tel" href="tel:+${k.wa}">${k.phone}</a></dd></div><div><dt>${T(k.emailLabel)}</dt><dd><a href="mailto:${k.email}">${k.email}</a></dd></div><div><dt>${T(k.officesLabel)}</dt><dd>${T(k.offices)}</dd></div></dl></div></section>
</main>
<footer class="foot"><div class="wrap"><p class="slogan">${T(k.tagline)}</p><div class="foot-end"><span>La Congolaise RDC SARL</span><a href="${url('home')}">${T(k.strip)}</a></div></div></footer>
<div class="bar"><a class="btn btn-cyan" href="#contact">${T(k.cta)}</a>${waLink('btn-line', 'WhatsApp')}</div>
</body>
</html>
`;
}

const write = (file, html) => { mkdirSync(dirname(`${OUT}/${file}`), { recursive: true }); writeFileSync(`${OUT}/${file}`, html); };
const faqSchema = (items, lang) => ({ '@type': 'FAQPage', mainEntity: items.map(([q, a]) => ({ '@type': 'Question', name: q[lang], acceptedAnswer: { '@type': 'Answer', text: a[lang] } })) });

for (const lang of LANGS) {
  write(`${paths.home[lang]}index.html`, page({ key: 'home', lang, title: c.home.title, desc: c.home.desc, main: homeMain, schema: [org(lang), { '@type': 'WebSite', '@id': `${c.SITE}/#site`, url: `${c.SITE}/`, name: 'Berlin Wall Digital', alternateName: 'BWD', inLanguage: LANGS, publisher: orgRef }, faqSchema(c.home.faq, lang)] }));
  for (const s of c.services) {
    const title = { fr: `${s.name.fr} à Kinshasa | Berlin Wall Digital`, en: `${s.name.en} in Kinshasa | Berlin Wall Digital` };
    write(`${paths[s.id][lang]}index.html`, page({ key: s.id, lang, title, desc: s.desc, main: serviceMain(s), schema: [{ '@type': 'Service', name: s.name[lang], description: s.desc[lang], provider: org(lang), areaServed: org(lang).areaServed, url: `${c.SITE}/${paths[s.id][lang]}` }, crumbs(lang, s.id, s.name[lang]), faqSchema(s.faq, lang)] }));
  }
  for (const g of c.guides) {
    const url = `${c.SITE}/${paths[g.id][lang]}`;
    write(`${paths[g.id][lang]}index.html`, page({ key: g.id, lang, title: g.title, desc: g.desc, main: guideMain(g), schema: [org(lang), { '@type': 'Article', headline: g.name[lang], description: g.desc[lang], inLanguage: lang, datePublished: g.date, dateModified: g.date, image: `${c.SITE}/assets/social-preview.jpg`, mainEntityOfPage: url, author: orgRef, publisher: orgRef }, crumbs(lang, g.id, g.name[lang])] }));
  }
  write(`${paths.about[lang]}index.html`, page({ key: 'about', lang, title: c.about.title, desc: c.about.desc, main: aboutMain, schema: [{ '@type': 'AboutPage', url: `${c.SITE}/${paths.about[lang]}`, name: c.about.title[lang], mainEntity: org(lang) }, crumbs(lang, 'about', c.about.name[lang])] }));
  const plain = (title, body) => (ctx) => `<section class="page-hero"><div class="wrap"><h1>${ctx.T(title)}</h1>${body(ctx)}</div></section>`;
  const p = c.privacy;
  write(`${paths.privacy[lang]}index.html`, page({ key: 'privacy', lang, title: { fr: `${p.title.fr} | Berlin Wall Digital`, en: `${p.title.en} | Berlin Wall Digital` }, desc: p.desc, main: (ctx) => `${plain(p.title, () => `<p>${ctx.T(p.desc)}</p>`)(ctx)}<section class="section"><div class="wrap prose">${p.body.map(([a, b]) => `<h2>${ctx.T(a)}</h2><p>${ctx.T(b)}</p>`).join('')}</div></section>` }));
  write(`${paths.thanks[lang]}index.html`, page({ key: 'thanks', lang, noindex: true, title: c.thanks.title, desc: c.thanks.text, main: plain(c.thanks.title, (ctx) => `<p>${ctx.T(c.thanks.text)}</p><div class="actions">${waButton(ctx, 'btn-cyan')}</div>`) }));
}
for (const lang of LANGS) write(`${paths.congolaise[lang]}index.html`, clientPage(lang));
write('404.html', page({ key: null, lang: 'fr', noindex: true, absolute: true, title: c.missing.title, desc: c.missing.text, main: (ctx) => `<section class="page-hero"><div class="wrap"><h1>${ctx.T(c.missing.title)}</h1><p>${ctx.T(c.missing.text)}</p><p lang="en">${c.missing.title.en}. ${c.missing.text.en}</p><div class="actions"><a class="btn btn-cyan" href="/">${ctx.T(c.ui.home)}</a>${waButton(ctx)}</div></div></section>` }));

const indexed = Object.entries(paths).filter(([k]) => !['thanks', 'congolaise'].includes(k)).map(([, p]) => p);
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${indexed.flatMap((p) => LANGS.map((l) => `<url><loc>${c.SITE}/${p[l]}</loc>${LANGS.map((x) => `<xhtml:link rel="alternate" hreflang="${x}" href="${c.SITE}/${p[x]}"/>`).join('')}</url>`)).join('\n')}\n</urlset>\n`);
write('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${c.SITE}/sitemap.xml\n`);
console.log(`Built ${LANGS.length * Object.keys(paths).length + 1} pages into ${OUT}/`);
