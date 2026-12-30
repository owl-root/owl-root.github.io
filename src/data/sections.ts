// The sections of the site: their order, pages, names, pictures and one line each. The menu, the path above a title
// and the first page are all made from this list, so they can not disagree. A page's address does not follow its section:
// an address that was published stays.
import type { IconName } from './icons';

type Section = { id: IconName; en: string; ar: string; pages: string[]; about: { en: string; ar: string } };
export const sections: Section[] = [
  { id: 'start', en: 'Start', ar: 'البداية', pages: ['start/what-is-owl-root', 'start/first-session', 'start/window'],
    about: { en: 'What the app does, your first command, and a tour.', ar: 'ما يفعله التطبيق، وأمرك الأول، وجولة فيه.' } },
  { id: 'install', en: 'Install', ar: 'التثبيت', pages: ['install', 'install/windows', 'install/kali', 'install/verify', 'install/graphics-card', 'install/look-after-kali', 'install/update-and-remove', 'admin/many-computers'],
    about: { en: 'Choose your edition, install it and look after it.', ar: 'اختر نسختك وثبّتها واعتنِ بها.' } },
  { id: 'use', en: 'Commands and terminal', ar: 'الأوامر والطرفية', pages: ['use/commands-and-terminal', 'use/builder', 'use/terminals', 'use/work-journal', 'use/recipes', 'use/own-tools'],
    about: { en: 'Find a command, build one, and make the library yours.', ar: 'اعثر على أمر، أو ركّبه، واجعل المكتبة لك.' } },
  { id: 'auto', en: 'Smart automation', ar: 'الأتمتة الذكية', pages: ['use/scan', 'use/results-and-reports', 'use/attack-map', 'use/write-a-strategy', 'use/proxy-and-vpn'],
    about: { en: 'Scans in steps, their results, and the report.', ar: 'الفحص على خطوات، ونتائجه، وتقريره.' } },
  { id: 'tools', en: 'Files, browser and look', ar: 'الملفات والمتصفح والمظهر', pages: ['use/files-and-editor', 'use/browser', 'use/kali-programs', 'use/appearance', 'use/backdrops', 'use/background', 'use/extensions', 'use/extension-pages', 'use/write-an-extension'],
    about: { en: 'The rest of your workspace in one window.', ar: 'بقية مساحة عملك في نافذة واحدة.' } },
  { id: 'ai', en: 'AI', ar: 'الذكاء الاصطناعي', pages: ['ai/connect-an-ai-app', 'ai/permissions', 'ai/assistant'],
    about: { en: 'Connect Claude or another app, and set its limits.', ar: 'اربط Claude أو غيره، وضع حدوده.' } },
  { id: 'help', en: 'Help', ar: 'المساعدة', pages: ['help', 'use/contact'],
    about: { en: 'The messages of the app, and how to reach us.', ar: 'رسائل التطبيق، وكيف تصل إلينا.' } },
  { id: 'book', en: 'Reference', ar: 'المرجع', pages: ['reference/tools', 'reference/strategies', 'reference/keyboard-shortcuts', 'reference/where-data-is-kept', 'reference/words'],
    about: { en: 'Every tool, every shortcut, and where things are kept.', ar: 'كل أداة، وكل اختصار، وأين تُحفظ الأشياء.' } },
  { id: 'trust', en: 'Trust', ar: 'الثقة', pages: ['trust/security', 'trust/updates-and-signatures', 'trust/extension-box', 'trust/report-a-vulnerability', 'trust/authorized-use', 'trust/privacy', 'trust/terms', 'trust/trademarks-and-notices'],
    about: { en: 'What protects you, where it ends, and what leaves your computer.', ar: 'ما يحميك، وأين ينتهي، وما الذي يغادر جهازك.' } },
  { id: 'releases', en: 'Releases', ar: 'الإصدارات', pages: ['releases'],
    about: { en: 'What each version changed.', ar: 'ما غيّره كل إصدار.' } },
];
