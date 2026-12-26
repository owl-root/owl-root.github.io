// The documentation site of OWL ROOT: languages, menu, search and look.
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import linksValidator from 'starlight-links-validator';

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
      components: { PageTitle: './src/components/PageTitle.astro', Footer: './src/components/Footer.astro' },
      // Pagefind's own ranking. It found the right Arabic page more often than Starlight's.
      pagefind: { ranking: { pageLength: 0.75, termFrequency: 1, termSaturation: 1.4, termSimilarity: 1 } },
      expressiveCode: { themes: ['dark-plus', 'light-plus'], styleOverrides: { borderRadius: '6px', frames: { shadowColor: 'transparent' } } },
      plugins: [linksValidator()],
      sidebar: [
        { label: 'Start', translations: { ar: 'البداية' }, items: ['start/what-is-owl-root', 'start/first-session'] },
        { label: 'Install', translations: { ar: 'التثبيت' }, items: ['install', 'install/windows', 'install/kali', 'install/verify', 'install/update-and-remove'] },
        { label: 'Use', translations: { ar: 'الاستخدام' }, items: ['use/commands-and-terminal', 'use/scan'] },
        { label: 'Help', translations: { ar: 'المساعدة' }, items: ['help', 'releases'] },
        { label: 'Trust', translations: { ar: 'الثقة' }, items: ['trust/security', 'trust/report-a-vulnerability', 'trust/authorized-use', 'trust/privacy', 'trust/terms', 'trust/trademarks-and-notices'] },
      ],
    }),
  ],
});
