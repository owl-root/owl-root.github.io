// Looks at the finished site for faults that only show on other people's devices. Runs after every build.
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join } from 'node:path';
const walk = (d) => readdirSync(d).flatMap((f) => (statSync(join(d, f)).isDirectory() ? walk(join(d, f)) : [join(d, f)]));
const files = walk('dist'), read = (f) => readFileSync(f, 'utf8'), bad = [];
const pages = files.filter((f) => f.endsWith('.html')), styles = files.filter((f) => f.endsWith('.css') && !f.includes('pagefind'));
const css = [...styles, ...pages].map(read).join('\n');
// iPhones before iOS 16.4 do not know "(width <= 50rem)" and would get no phone layout.
const range = css.match(/@media[^{]*\((?:width|height)\s*[<>=][^{]*/g) ?? [];
if (range.length) bad.push(`${range.length} rules for the size of the window in a form older phones do not know: ${range[0]}`);
// iPhones before iOS 17 do not know popovers: without this rule the menu covers every page.
if (!/@supports not selector\(:popover-open\)/.test(css)) bad.push('the menu has no rule for phones without popovers');
for (const f of pages) {
  const h = read(f);
  if (f.endsWith('404.html')) continue;
  if (!h.includes('id="menu-button"')) bad.push(`${f}: no menu button`);
  if (!h.includes('rel="apple-touch-icon"') || !h.includes('property="og:image"')) bad.push(`${f}: no icon or picture for phones`);
  if (/<table(?![^>]*role="table")/.test(h)) bad.push(`${f}: a table a phone can not show`);
  for (const m of h.matchAll(/(?:src|href|poster)="(\/[^"#?]*\.(?:png|svg|webp|css|js|woff2|mp4))"/g)) if (!existsSync(join('dist', m[1]))) bad.push(`${f}: missing ${m[1]}`);
}
// A clip has no sound and stays light: a reader on a phone pays for every megabyte.
for (const f of files.filter((x) => x.endsWith('.mp4'))) { if (statSync(f).size > 700 * 1024) bad.push(`${f}: a clip over 700 KB`); if (statSync(f).size < 20 * 1024) bad.push(`${f}: a clip with nothing in it`); if (readFileSync(f).includes('mp4a')) bad.push(`${f}: a clip with sound`); }
if (bad.length) { console.log(bad.slice(0, 20).join('\n')); process.exit(1); }
console.log(`${pages.length} built pages checked for phones, nothing to mend.`);
