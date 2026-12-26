// The words of the first page, in both languages side by side, so neither is changed alone.
export const home = {
  en: {
    lead: 'OWL ROOT is a desktop workspace for Kali Linux. It puts a real Kali terminal beside a library of explained commands, and compares every step of a scan with the scope you set. It is a public beta.',
    windows: 'Install on Windows',
    kali: 'Install on Kali Linux',
    rule: 'Use OWL ROOT only on systems you own or have written permission to test.',
    alt: 'The main window of OWL ROOT: the list of tools at the left, and an Nmap command with its target and its option explained.',
    card: 'The card of an Nmap command: its target, the finished command and the meaning of its option.',
    version: ['These pages describe version', '.'],
    groups: [
      { title: 'Start here', links: [
        { href: '/start/what-is-owl-root/', name: 'What OWL ROOT is', text: 'What it does, and what it does not do.' },
        { href: '/start/first-session/', name: 'Your first session', text: 'Choose a command, understand it, and run it on your own system.' },
        { href: '/use/scan/', name: 'Run a scan', text: 'Set a target you are allowed to test, and read the results.' },
      ] },
      { title: 'When something is wrong', links: [
        { href: '/help/', name: 'Fix a problem', text: 'The messages of the app, and what to do about each.' },
        { href: '/releases/', name: 'What changed in each version', text: 'The last ten versions, newest first.' },
      ] },
      { title: 'Before you trust it', links: [
        { href: '/trust/security/', name: 'How it protects you, and its limits', text: 'What you may rely on, and what you may not.' },
        { href: '/trust/privacy/', name: 'Privacy', text: 'What leaves your computer, and when.' },
        { href: '/install/verify/', name: 'Check a downloaded file', text: 'Compare your file with the list of the team.' },
        { href: '/trust/report-a-vulnerability/', name: 'Report a vulnerability', text: 'How to tell the team in private.' },
      ] },
    ],
  },
  ar: {
    lead: 'OWL ROOT مساحة عمل مكتبية لكالي لينكس. يضع طرفية كالي حقيقية بجانب مكتبة أوامر مشروحة، ويقارن كل خطوة من خطوات الفحص بالنطاق الذي تحدده. وهو إصدار تجريبي عام.',
    windows: 'التثبيت على ويندوز',
    kali: 'التثبيت على كالي لينكس',
    rule: 'استخدم OWL ROOT على الأنظمة التي تملكها أو لديك إذن مكتوب بفحصها فقط.',
    alt: 'نافذة OWL ROOT الرئيسية: قائمة الأدوات في اليسار، وأمر Nmap مع هدفه وشرح خياره، ونتيجته في طرفية كالي في الأسفل.',
    card: 'بطاقة أمر Nmap: هدفه، والأمر المكتمل، ومعنى خياره.',
    version: ['تصف هذه الصفحات الإصدار', '.'],
    groups: [
      { title: 'ابدأ من هنا', links: [
        { href: '/start/what-is-owl-root/', name: 'ما هو OWL ROOT', text: 'ما يفعله، وما لا يفعله.' },
        { href: '/start/first-session/', name: 'جلستك الأولى', text: 'اختر أمراً وافهمه ونفّذه على نظامك.' },
        { href: '/use/scan/', name: 'إجراء فحص', text: 'حدّد هدفاً يحق لك فحصه، ثم اقرأ النتائج.' },
      ] },
      { title: 'عندما يحدث خطأ', links: [
        { href: '/help/', name: 'حل المشكلات', text: 'رسائل التطبيق، وما تفعله عند كل منها.' },
        { href: '/releases/', name: 'ما تغيّر في كل إصدار', text: 'آخر عشرة إصدارات، والأحدث أولاً.' },
      ] },
      { title: 'قبل أن تثق به', links: [
        { href: '/trust/security/', name: 'كيف يحميك، وما حدوده', text: 'ما يمكنك الاعتماد عليه، وما لا يمكنك.' },
        { href: '/trust/privacy/', name: 'الخصوصية', text: 'ما الذي يغادر جهازك، ومتى.' },
        { href: '/install/verify/', name: 'التحقق من ملف منزَّل', text: 'قارن ملفك بقائمة الفريق.' },
        { href: '/trust/report-a-vulnerability/', name: 'الإبلاغ عن ثغرة', text: 'كيف تخبر الفريق على انفراد.' },
      ] },
    ],
  },
} as const;
