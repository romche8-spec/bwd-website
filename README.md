# Berlin Wall Digital website

Bilingual (French and English) static site for [berlinwalldigital.com](https://berlinwalldigital.com/), hosted on Netlify. No runtime or build dependencies: only Node 22.

## Edit and preview

- All copy, links and services: `src/content.mjs`. Each text is `t('français', 'English')`.
- About page and guides: `src/guides.mjs`, same format. Change a guide's `date` when you change its content.
- `src/root/`: files served unchanged at the site root. The `google….html` and `BingSiteAuth.xml` files prove ownership to Google Search Console and Bing Webmaster Tools, so keep them.
- Page structure: `build.mjs`. Look: `src/site.css`. Menu and project form: `src/site.js`.
- `node scripts/check.mjs` builds into `dist/` and fails on a missing translation, a broken link or inline code that the security policy would block. Netlify runs the same command.
- `npx serve dist` shows the result locally.

Adding a service to `services` in `src/content.mjs` creates its French and English pages, menu entries, form option and sitemap entry. Adding a guide to `guides` in `src/guides.mjs` creates its pages, links and sitemap entry.

## Project form

Submitting opens WhatsApp with the message already written. The visitor still presses Send there. The form also posts a copy to Netlify Forms, so a request is kept even if the visitor stops at that point.

That copy works only after **Forms > Enable form detection** is switched on in Netlify, followed by a new deploy. Until then WhatsApp works alone and the page does not claim that a copy was received. Set an email notification under **Forms > Submission notifications**.

If analytics, cookies or another place to store requests is added, update the privacy page and the security policy in `netlify.toml`.

## Content rules

No prices, client numbers, testimonials or guarantees are published without approval. `assets/` holds the original logo and hero image; the optimised copies are in `src/assets/`. Archivo is used under the SIL Open Font License.

## La Congolaise site

The rebuilt La Congolaise site is served at `/realisations/la-congolaise/` and `/en/work/la-congolaise/`. Its text and contacts are in `src/lacongolaise.mjs`, its structure is `clientPage` in `build.mjs`. It is marked `noindex` and left out of the sitemap so that it does not compete with lacongolaise.com in search results.
