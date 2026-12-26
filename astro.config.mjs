// The documentation site of OWL ROOT: languages, menu, search and look.
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import linksValidator from 'starlight-links-validator';
import { sections } from './src/data/sections.ts';

export default defineConfig({
  site: 'https://owl-root.github.io',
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
      head: [{ tag: 'script', content: "try{if(localStorage.getItem('owl-menu')==='closed')document.documentElement.dataset.menu='closed'}catch{}" }],
      components: {
        Header: './src/components/Header.astro',
        MobileMenuToggle: './src/components/NoToggle.astro',
        Sidebar: './src/components/Sidebar.astro',
        PageTitle: './src/components/PageTitle.astro',
        Footer: './src/components/Footer.astro',
      },
      // Pagefind's own ranking. It found the right Arabic page more often than Starlight's.
      pagefind: { ranking: { pageLength: 0.75, termFrequency: 1, termSaturation: 1.4, termSimilarity: 1 } },
      expressiveCode: { themes: ['dark-plus', 'light-plus'], styleOverrides: { borderRadius: '6px', frames: { shadowColor: 'transparent' } } },
      plugins: [linksValidator()],
      sidebar: [
        { label: 'Overview', translations: { ar: 'نظرة عامة' }, link: '/' },
        ...sections.map((s) => ({ label: s.en, translations: { ar: s.ar }, items: s.pages })),
      ],
    }),
  ],
});
