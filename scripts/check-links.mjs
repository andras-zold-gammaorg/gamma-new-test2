// Checks every internal link (and #anchor) in the built site. Run after `npm run build`.
import { readdir, readFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..', 'dist', 'client');
const dynamic = new Set(['/api/cv', '/api/quote']);

async function walk(dir) {
  const out = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...(await walk(p)));
    else if (e.name.endsWith('.html')) out.push(p);
  }
  return out;
}

const files = await walk(root);
const ids = new Map();
const pages = new Map();
for (const f of files) {
  const html = await readFile(f, 'utf8');
  const rel = '/' + path.relative(root, f).replace(/\\/g, '/');
  const url = rel.endsWith('/index.html') ? rel.slice(0, -'index.html'.length) : rel;
  pages.set(url, html);
  ids.set(url, new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])));
}

const resolve = (u) => {
  if (dynamic.has(u)) return u;
  const clean = decodeURI(u);
  if (pages.has(clean)) return clean;
  if (pages.has(clean + '/')) return clean + '/';
  if (existsSync(path.join(root, clean))) return clean;
  return null;
};

let bad = 0;
let count = 0;
for (const [page, html] of pages) {
  for (const m of html.matchAll(/\s(?:href|action)="([^"]+)"/g)) {
    const raw = m[1].replace(/&amp;/g, '&');
    if (/^(https?:|mailto:|tel:|data:)/.test(raw)) continue;
    count++;
    const [pathPart, hash] = raw.split('#');
    const target = pathPart === '' ? page : resolve(pathPart.split('?')[0]);
    if (!target) {
      console.log(`✗ ${page} → ${raw} (missing page)`);
      bad++;
      continue;
    }
    if (hash && ids.has(target) && !ids.get(target).has(hash)) {
      console.log(`✗ ${page} → ${raw} (missing #${hash})`);
      bad++;
    }
  }
}
console.log(`${pages.size} pages, ${count} internal links checked, ${bad} broken.`);
process.exit(bad ? 1 : 0);
