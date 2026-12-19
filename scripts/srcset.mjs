// Post-build: give every <img src="/images/…"> a srcset of the 480w/960w copies (made by scripts/gen-images.py).
// Optional data-sizes="…" on an <img> sets its sizes; otherwise a sensible default is used.
import { readdirSync, readFileSync, writeFileSync, existsSync, statSync } from 'node:fs';
import { join } from 'node:path';
import sharp from 'sharp';
const DIST = 'dist', DEF = '(max-width: 767px) 100vw, 60vw';
const walk = (d) => readdirSync(d).flatMap((n) => { const p = join(d, n); return statSync(p).isDirectory() ? walk(p) : p.endsWith('.html') ? [p] : []; });
let n = 0;
const widths = {};
for (const file of walk(DIST)) for (const m of readFileSync(file, 'utf8').matchAll(/src="(\/images\/(?!_w\/)[^"]+\.webp)"/g)) widths[m[1]] ??= null;
await Promise.all(Object.keys(widths).map(async (k) => { try { widths[k] = (await sharp(join(DIST, k)).metadata()).width; } catch {} }));
for (const file of walk(DIST)) {
  const html = readFileSync(file, 'utf8');
  const out = html.replace(/<img\b[^>]*>/g, (tag) => {
    if (/\ssrcset=/.test(tag)) return tag;
    const m = tag.match(/\ssrc="(\/images\/(?!_w\/)[^"]+\.webp)"/); if (!m) return tag;
    const rel = m[1].slice('/images/'.length);
    const set = [480, 720, 960].filter((w) => existsSync(join(DIST, 'images/_w', String(w), rel))).map((w) => `/images/_w/${w}/${rel} ${w}w`);
    if (!set.length) return tag;
    const full = widths[m[1]]; if (!full) return tag; set.push(`${m[1]} ${full}w`);
    const ds = tag.match(/\sdata-sizes="([^"]+)"/);
    n++;
    return tag.replace(/\sdata-sizes="[^"]+"/, '').replace(/\s*\/?>$/, ` srcset="${set.join(', ')}" sizes="${ds ? ds[1] : DEF}" />`);
  });
  if (out !== html) writeFileSync(file, out);
}
console.log(`srcset: ${n} images`);
