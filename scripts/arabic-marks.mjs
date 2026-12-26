// WebKit on Linux lifts a whole word off the line when it ends with a mark, as in "فوراً". An invisible sign after the
// mark (U+200C, zero width non-joiner) keeps the word down, and changes nothing in other browsers. It is put into the
// built Arabic pages only, so the texts and the search index stay as they were written.
// Usage: node scripts/arabic-marks.mjs [folder]
import { readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
const root = join(process.argv[2] ?? 'dist', 'ar'), walk = (d) => readdirSync(d).flatMap((f) => (statSync(join(d, f)).isDirectory() ? walk(join(d, f)) : [join(d, f)]));
const parts = /(<!--[\s\S]*?-->|<(script|style|title|textarea)\b[\s\S]*?<\/\2>|<[^>]+>)/, end = /([\u064B-\u0652])(?=[\s.,،؛:؟!)»"'\]]|$)/gu;
let n = 0;
for (const f of walk(root).filter((x) => x.endsWith('.html'))) {
  // split() also returns the name inside the second group: every third piece is text, then a tag, then that name.
  const piece = readFileSync(f, 'utf8').split(parts), out = [];
  for (let i = 0; i < piece.length; i += 3) out.push(piece[i].replace(end, (m) => { n++; return m + '\u200C'; }), piece[i + 1] ?? '');
  writeFileSync(f, out.join(''));
}
console.log(`${n} words that end with a mark kept on their line.`);
