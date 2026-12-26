# Writing for this site

Corrections are welcome as [issues](https://github.com/owl-root/owl-root.github.io/issues/new?template=page.yml). Pull requests from outside the team are not taken.

## Pages

- One page answers one question. A page exists in English and Arabic, or not at all.
- Both languages have the same headings, steps, tables and commands, in the same order. The words may be freer, the facts may not.
- Write what a published version does. No plans, no "soon", no "now".
- Name the edition where the two differ. A page for Kali Linux does not speak of Windows.
- Set `version` to the version you compared the page with.

## Words

- Speak to the reader as "you". Say who acts: the reader or the app.
- Put the condition first: "If Windows asks for approval, choose **Yes**".
- Say where, then what: "In **Settings**, open **Updates**".
- Names of buttons are the app's own, in bold, in each language.
- Arabic is formal. A sentence in Arabic does not end with a command.
- No promises and no comparisons with other products.
- Examples use `127.0.0.1` or a machine of the reader. Never a real address.
- A picture only where a control is hard to find, always with words that describe it, without names, targets or a mouse pointer in it.
- A clip shows one action from start to end: no sound, no words added, under 700 KB, in both languages under the same name (`public/clips/en` and `public/clips/ar`), with a still beside it. The page must make sense without it.

`npm run check` looks for most of this.
