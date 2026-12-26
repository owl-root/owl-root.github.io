// The documentation site of OWL ROOT: languages, menu, search and look.
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import linksValidator from 'starlight-links-validator';
import { sections } from './src/data/sections.ts';

export default defineConfig({
  site: 'https://owl-root.github.io',
  // Phones from iOS 15.4 and Chrome 100 on. Without this the rules for small screens are written in a form
  // (width <= 50rem) that iPhones before iOS 16.4 do not know, and they get no phone layout at all.
  vite: { build: { cssTarget: ['safari15.4', 'chrome100', 'firefox100'], target: ['safari15.4', 'chrome100', 'firefox100'] } },
  server: { host: '127.0.0.1', port: 4321 },
  integrations: [
    starlight({
      title: { en: 'OWL ROOT Docs', ar: 'وثائق OWL ROOT' },
      logo: { src: './src/assets/mark.svg', alt: '' },
      favicon: '/favicon.svg',
      locales: {
        root: { label: 'English', lang: 'en' },
        ar: { label: 'العربية', lang: 'ar', dir: 'rtl' },
      },
      customCss: ['./src/styles/fonts.css', './src/styles/owl.css'],
      // The team's official accounts only, never those of its members.
      social: [
        { icon: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/nightroot.team/' },
        { icon: 'github', label: 'GitHub', href: 'https://github.com/amor1r00/night-root-releases' },
      ],
      // Before the first paint, so a folded menu does not flash open.
      head: [
        { tag: 'link', attrs: { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' } },
        { tag: 'link', attrs: { rel: 'icon', type: 'image/png', sizes: '48x48', href: '/favicon-48.png' } },
        { tag: 'meta', attrs: { name: 'theme-color', media: '(prefers-color-scheme: dark)', content: '#181818' } },
        { tag: 'meta', attrs: { name: 'theme-color', media: '(prefers-color-scheme: light)', content: '#f6f7f7' } },
        { tag: 'meta', attrs: { property: 'og:image', content: 'https://owl-root.github.io/share.png' } },
        { tag: 'meta', attrs: { property: 'og:image:width', content: '1200' } },
        { tag: 'meta', attrs: { property: 'og:image:height', content: '630' } },
        { tag: 'script', content: "try{if(localStorage.getItem('owl-menu')==='closed')document.documentElement.dataset.menu='closed'}catch{}" },
      ],
      components: {
        Header: './src/components/Header.astro',
        MobileMenuToggle: './src/components/NoToggle.astro',
        Sidebar: './src/components/Sidebar.astro',
        PageSidebar: './src/components/PageSidebar.astro',
        PageTitle: './src/components/PageTitle.astro',
        MarkdownContent: './src/components/MarkdownContent.astro',
        Footer: './src/components/Footer.astro',
      },
      // Pagefind's own ranking. It found the right Arabic page more often than Starlight's.
      pagefind: { ranking: { pageLength: 0.75, termFrequency: 1, termSaturation: 1.4, termSimilarity: 1 } },
      expressiveCode: { themes: ['dark-plus', 'light-plus'], defaultProps: { wrap: true }, styleOverrides: { borderRadius: '6px', frames: { shadowColor: 'transparent' } } },
      plugins: [linksValidator()],
      sidebar: [
        { label: 'Overview', translations: { ar: 'نظرة عامة' }, link: '/' },
        ...sections.map((s) => ({ label: s.en, translations: { ar: s.ar }, items: s.pages })),
      ],
    }),
  ],
});
