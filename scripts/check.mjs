// Checks every page: both languages are equal, no forbidden words, nothing that looks like a secret.
// Usage: node scripts/check.mjs [content folder]
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, relative } from 'node:path';
const root = process.argv[2] ?? 'src/content/docs';
const walk = (d) => readdirSync(d).flatMap((f) => (statSync(join(d, f)).isDirectory() ? walk(join(d, f)) : [join(d, f)]));
const files = walk(root).filter((f) => /\.mdx?$/.test(f)).map((f) => relative(root, f).replaceAll('\\', '/'));
const read = (f) => readFileSync(join(root, f), 'utf8').replace(/\r/g, '');
const bad = [];
const say = (f, what) => bad.push(`${f}: ${what}`);
const front = (s) => Object.fromEntries([...(s.match(/^---\n([\s\S]*?)\n---/)?.[1] ?? '').matchAll(/^(\w+): (.*)$/gm)].map((m) => [m[1], m[2]]));
const shape = (s) => {
  const body = s.replace(/^---\n[\s\S]*?\n---/, ''), code = [...body.matchAll(/^ *```[\s\S]*?^ *```/gm)].map((m) => m[0].replace(/^ +/gm, ''));
  const rest = body.replace(/^ *```[\s\S]*?^ *```/gm, '');
  return { headings: [...rest.matchAll(/^(#+) /gm)].map((m) => m[1].length).join(''), code: code.join('\n'), steps: (rest.match(/^\d+\. /gm) ?? []).length, bullets: (rest.match(/^- /gm) ?? []).length, rows: (rest.match(/^\|/gm) ?? []).length, notes: [...rest.matchAll(/^:::(\w+)/gm)].map((m) => m[1]).join(), pictures: (rest.match(/!\[/g) ?? []).length };
};
// 1. Pairs
const en = files.filter((f) => !f.startsWith('ar/')), ar = files.filter((f) => f.startsWith('ar/')).map((f) => f.slice(3));
for (const f of en) if (!ar.includes(f)) say(f, 'has no Arabic page');
for (const f of ar) if (!en.includes(f)) say('ar/' + f, 'has no English page');
for (const f of en.filter((x) => ar.includes(x))) {
  const a = read(f), b = read('ar/' + f), x = shape(a), y = shape(b);
  for (const k of Object.keys(x)) if (x[k] !== y[k]) say(f, `${k} differ between the languages`);
  for (const k of ['editions', 'version', 'template']) if (front(a)[k] !== front(b)[k]) say(f, `${k} differs between the languages`);
}
// 2. Words. Exported texts (legal, releases, notices) are not rewritten here, so only names are checked in them.
const exported = /trust\/(terms|privacy|authorized-use|trademarks-and-notices)\.md$|releases\.md$|reference\/tools\.md$/;
const never = [[/faster than|bare metal|vmware|works with all hardware|no virtual machine/i, 'a claim we do not make'], [/guarantee|undetectable|100 ?%|مضمون|100٪/i, 'a promise we can not keep'],
  [/\b(coming soon|currently|in the future)\b|قريباً|حالياً/i, 'speaks of time'], [/\bplease\b|!(?!\[)(?=\s|$)/i, 'not our tone'], [/\b(هسه|شلون|مو|راح|اكو|شنو|لازم|وين|ليش)\b/, 'dialect'], [/\p{Extended_Pictographic}(?<!™)/u, 'an emoji']];
for (const f of files) {
  const s = read(f), prose = s.replace(/^ *```[\s\S]*?^ *```/gm, '').replace(/^---\n[\s\S]*?\n---/, (m) => m.replace(/^\w+: /gm, ''));
  for (const m of prose.replace(/`[^`]*`/g, '').matchAll(/\b(owl ?root|night ?root|kali ?linux)\b/gi)) if (!['OWL ROOT', 'NIGHT ROOT', 'Kali Linux', 'KALI LINUX'].includes(m[0])) say(f, `a name is misspelled: ${m[0]}`);
  if (f.startsWith('ar/') && /(?<!\u2066)\b0\.1\.0-beta/.test(prose.replace(/`[^`]*`/g, '').replace(/^0\.1\.0.*$/m, ''))) say(f, 'a version number in Arabic without isolates is drawn backwards');
  if (f.startsWith('ar/') && /(?<!\u2066)Ctrl\+,/.test(prose)) say(f, 'Ctrl+, in Arabic without isolates is drawn backwards');
  if (exported.test(f)) continue;
  // Words in bold are the app's own, copied as they are.
  const ours = prose.replace(/\*\*.+?\*\*/g, '');
  for (const [re, why] of never) { const m = ours.match(re); if (m) say(f, `${why}: "${m[0]}"`); }
  prose.split('\n').forEach((line, i) => {
    if (/sandbox/i.test(line) && !/is not a security sandbox/.test(line)) say(f, `"sandbox" outside Microsoft's sentence`);
    if (/isolat|معزول/i.test(line) && !/Extensions with code|إضافات الشيفرة/.test(line)) say(f, '"isolated" about something other than the extension box');
    if (/!\[\s*\]/.test(line)) say(f, 'a picture without words');
    if (/\]\(\/(?!ar\/)/.test(line) && f.startsWith('ar/')) say(f, 'an Arabic page links to an English one');
  });
  if (front(s).editions === 'kali' && /WSL|Windows|ويندوز/.test(prose)) say(f, 'a page of the Kali edition speaks of Windows');
  for (const part of prose.split(/^### (?=On |على )/m).slice(1)) if (/^(On Kali Linux|على كالي لينكس)/.test(part) && /WSL/.test(part.split(/^##/m)[0])) say(f, 'the Kali part speaks of WSL');
}
// 3. Leaks: general patterns only. The list of private names is itself private and lives elsewhere.
const leaks = [[/gh[pousr]_\w{20,}|github_pat_\w+|sk-[\w-]{20,}|AKIA\w{16}|-----BEGIN/, 'a key'], [/[\w.+-]+@(?!astrojs)[\w-]+\.[a-z]{2,}/i, 'an e-mail address'],
  [/\b(10\.\d+|192\.168|172\.(1[6-9]|2\d|3[01]))\.\d+(\.\d+)?/, 'a private address'], [/C:\\Users|\/home\/(?!kali\b)\w+/i, "a person's folder"], [/\bsrc(-tauri)?\/|\.rs\b|\.svelte\b/, 'a path of the source'], [/workers\.dev/i, 'an internal address']];
for (const f of files) for (const [re, why] of leaks) { const m = read(f).match(re); if (m) say(f, `looks like ${why}: "${m[0].slice(0, 12)}..."`); }
if (bad.length) { console.log(bad.join('\n')); console.log(`\n${bad.length} to mend in ${files.length} pages.`); process.exit(1); }
console.log(`${files.length} pages checked, nothing to mend.`);
