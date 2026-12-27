// Builds the site, then fails on missing translations, broken internal links or inline code the CSP would block.
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, join, normalize } from 'node:path';
import * as content from '../src/content.mjs';
await import('../build.mjs');

const OUT = process.env.OUT || 'dist';
const errors = [];
(function walk(v, path) {
  if (!v || typeof v !== 'object') return;
  if ('fr' in v || 'en' in v) { if (!v.fr || !v.en) errors.push(`missing translation: ${path}`); return; }
  for (const [k, x] of Object.entries(v)) walk(x, `${path}.${k}`);
})({ ...content }, 'content');

const files = readdirSync(OUT, { recursive: true }).filter((f) => f.endsWith('.html') && !existsSync(join('src/root', f)));
const ids = (f) => new Set([...readFileSync(f, 'utf8').matchAll(/ id="([^"]+)"/g)].map((m) => m[1]));
for (const f of files) {
  const file = join(OUT, f);
  const html = readFileSync(file, 'utf8');
  if (/ style="| on[a-z]+="|<style|<script(?![^>]*(src=|ld\+json))/.test(html)) errors.push(`${f}: inline style or script`);
  if ((html.match(/<h1/g) || []).length !== 1) errors.push(`${f}: needs exactly one h1`);
  const all = [...html.matchAll(/ id="([^"]+)"/g)].map((m) => m[1]);
  if (new Set(all).size !== all.length) errors.push(`${f}: duplicate id`);
  const refs = [...html.matchAll(/(?:href|src)="([^"]+)"/g)].map((m) => m[1]);
  for (const s of html.matchAll(/srcset="([^"]+)"/g)) refs.push(...s[1].split(',').map((x) => x.trim().split(' ')[0]));
  for (const r of refs) {
    if (/^(https?|mailto|tel):/.test(r)) continue;
    const [path, hash] = r.split('#');
    let target = !path ? file : normalize(path.startsWith('/') ? join(OUT, path) : join(dirname(file), path));
    if (existsSync(target) && statSync(target).isDirectory()) target = join(target, 'index.html');
    if (!existsSync(target)) errors.push(`${f}: broken link ${r}`);
    else if (hash && !ids(target).has(hash)) errors.push(`${f}: missing anchor ${r}`);
  }
}
if (errors.length) { console.error(errors.join('\n')); process.exit(1); }
console.log(`Checked ${files.length} pages: links, anchors, translations and CSP are clean.`);
