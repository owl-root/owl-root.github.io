// Puts the files of the published version beside those of the new one, before it is published.
// Browsers keep a page for ten minutes. Its styles and scripts have names that change with every version, and GitHub
// removes the old ones at once: a reader who came a moment earlier would see a page without any design.
// Only what the published pages use is taken, so never more than one version back.
// Usage: node scripts/keep-previous.mjs [address] [folder]
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
const site = process.argv[2] ?? 'https://owl-root.github.io', dist = process.argv[3] ?? 'dist';
const get = async (path) => { const r = await fetch(site + path, { cache: 'no-store', signal: AbortSignal.timeout(20000) }); if (!r.ok) throw new Error(`${path} answered ${r.status}`); return r; };
const named = (text) => [...text.matchAll(/(?:\/_astro\/|\.\/)([\w-]+(?:\.[\w-]+)*\.(?:css|js|woff2|webp|png|svg))/g)].map((m) => m[1]);
const each = async (list, work) => { const todo = [...list]; await Promise.all(Array.from({ length: 6 }, async () => { while (todo.length) await work(todo.pop()); })); };
try {
  const pages = [...(await (await get('/sitemap-0.xml')).text()).matchAll(/<loc>https?:\/\/[^/]+([^<]*)/g)].map((m) => m[1] || '/');
  const seen = new Set(), queue = [];
  const note = (text) => { for (const f of named(text)) if (!seen.has(f)) { seen.add(f); queue.push(f); } };
  await each([...pages, '/404.html'], async (p) => note(await (await get(p)).text()));
  mkdirSync(join(dist, '_astro'), { recursive: true });
  let kept = 0, bytes = 0;
  while (queue.length) await each(queue.splice(0), async (f) => {
    const r = await fetch(`${site}/_astro/${f}`, { cache: 'no-store', signal: AbortSignal.timeout(20000) });
    if (!r.ok) return; // a name inside a script that is no file of ours
    const body = Buffer.from(await r.arrayBuffer());
    if (/\.(css|js)$/.test(f)) note(body.toString('utf8')); // styles name fonts, scripts name scripts
    const to = join(dist, '_astro', f); if (!existsSync(to)) { writeFileSync(to, body); kept++; bytes += body.length; }
  });
  console.log(`${pages.length} published pages read, ${kept} files of the version before kept (${Math.round(bytes / 1024)} KB).`);
} catch (e) {
  console.log(`::warning::The files of the version before were not kept: ${e.message}`); // the new version is still good by itself
}
