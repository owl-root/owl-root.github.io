// The sections of the site: their order, pages, names, pictures and one line each. The menu, the path above a title
// and the first page are all made from this list, so they can not disagree.
import type { IconName } from './icons';

type Section = { id: IconName; en: string; ar: string; pages: string[]; about: { en: string; ar: string } };
export const sections: Section[] = [
  { id: 'start', en: 'Start', ar: 'البداية', pages: ['start/what-is-owl-root', 'start/first-session'],
    about: { en: 'What the app does, and your first command.', ar: 'ما يفعله التطبيق، وأمرك الأول.' } },
  { id: 'install', en: 'Install', ar: 'التثبيت', pages: ['install', 'install/windows', 'install/kali', 'install/verify', 'install/update-and-remove'],
    about: { en: 'Choose your edition, install it and keep it up to date.', ar: 'اختر نسختك وثبّتها وأبقها محدّثة.' } },
  { id: 'use', en: 'Use', ar: 'الاستخدام', pages: ['use/commands-and-terminal', 'use/scan'],
    about: { en: 'From the library to the terminal, and scans in steps.', ar: 'من المكتبة إلى الطرفية، والفحص على خطوات.' } },
  { id: 'help', en: 'Help', ar: 'المساعدة', pages: ['help'],
    about: { en: 'The messages of the app, and what to do about each.', ar: 'رسائل التطبيق، وما تفعله عند كل منها.' } },
  { id: 'trust', en: 'Trust', ar: 'الثقة', pages: ['trust/security', 'trust/report-a-vulnerability', 'trust/authorized-use', 'trust/privacy', 'trust/terms', 'trust/trademarks-and-notices'],
    about: { en: 'What protects you, where it ends, and what leaves your computer.', ar: 'ما يحميك، وأين ينتهي، وما الذي يغادر جهازك.' } },
  { id: 'releases', en: 'Releases', ar: 'الإصدارات', pages: ['releases'],
    about: { en: 'What each version changed.', ar: 'ما غيّره كل إصدار.' } },
];
