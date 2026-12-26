// Asks every address outside the site whether it still answers. Usage: node scripts/outside-links.mjs
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
const walk = (d) => readdirSync(d).flatMap((f) => (statSync(join(d, f)).isDirectory() ? walk(join(d, f)) : [join(d, f)]));
const where = new Map();
for (const f of walk('src').filter((x) => /\.(mdx?|astro|ts)$/.test(x))) for (const m of readFileSync(f, 'utf8').matchAll(/https:\/\/[^\s)'"`<>\]]+/g)) {
  const u = m[0].replace(/[.,]$/, ''); if (!u.startsWith('https://owl-root.github.io')) where.set(u, [...(where.get(u) ?? []), f]);
}
let bad = 0;
await Promise.all([...where].map(async ([u, files]) => {
  let state = 'no answer';
  for (let i = 0; i < 2; i++) { try { const r = await fetch(u, { redirect: 'follow', signal: AbortSignal.timeout(20000) }); state = r.status; if (r.ok) break; } catch { /* tried again */ } }
  if (typeof state !== 'number' || state === 404 || state === 410 || state >= 500) { bad++; console.log(`${state}  ${u}\n      ${files.join(', ')}`); }
}));
console.log(`${where.size} addresses, ${bad} to look at.`);
process.exit(bad ? 1 : 0);
