# OWL ROOT documentation

The source of [owl-root.github.io](https://owl-root.github.io/), the documentation of OWL ROOT in English and Arabic.

The application itself is on the [releases page](https://github.com/amor1r00/night-root-releases/releases). Its source code is not in this repository.

## A mistake on a page

Use the link at the foot of the page, or [open an issue](https://github.com/owl-root/owl-root.github.io/issues/new?template=page.yml). For a problem with the application, use the flag above Settings in the application. For a vulnerability, read [Report a vulnerability](https://owl-root.github.io/trust/report-a-vulnerability/) and don't open an issue.

## Work on the site

Needs Node 24.

```sh
npm ci --ignore-scripts
npm run dev      # see the pages while you write
npm run check    # both languages equal, words, nothing private
npm run build    # the finished site, with a check of every link inside it
```

English pages are in `src/content/docs`, the Arabic ones in `src/content/docs/ar` under the same names. [CONTRIBUTING.md](CONTRIBUTING.md) has the writing rules.

## Publishing

A change on `main` is checked and built. It appears on the site only after an owner approves that publication.

The files of the version before stay for one more version, because browsers keep a page for ten minutes and need its styles.

Copyright NIGHT ROOT team. See [LICENSE](LICENSE).
