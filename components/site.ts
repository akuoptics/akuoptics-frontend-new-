/* Links and copy shared across pages. Content matches akuoptics.co.uk. */

export const trialUrl = 'https://app.akuoptics.co.uk';
export const demoUrl = 'https://calendar.app.google/7FdNpiQ5XJEFvnVBA';
export const salesEmail = 'sales@akuoptics.co.uk';

/** Used by the previous hero (components/hero-classic.tsx). */
export const actionClass =
  'group inline-flex min-h-13 items-center justify-center gap-4 rounded-lg px-6 text-sm font-semibold transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_8px_30px_#DF9A3E30] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DF9A3E] focus-visible:ring-offset-4 focus-visible:ring-offset-page';

/** Primary navigation (from the website prototype). */
export const navLinks: [label: string, href: string][] = [
  ['Platform', '/platform'],
  ['Recalls', '/recalls'],
  ['AI', '/ai'],
  ['Pricing', '/pricing'],
  ['Compare', '/compare'],
  ['Guides', '/guides'],
];
/** Extra links shown only in the mobile menu. */
export const mobileExtraLinks: [label: string, href: string][] = [
  ['Switching', '/switching'],
  ['Blog', '/blog'],
  ['About', '/about'],
];

export const footerBlurb = 'AI-native practice management for independent opticians.';
export const footerColumns: { title: string; links: [label: string, href: string][] }[] = [
  {
    title: 'Product',
    links: [['Platform', '/platform'], ['Diary', '/features/diary'], ['Clinical records', '/features/clinical-records'], ['Dispensing and EPOS', '/features/dispensing-epos'], ['Recalls', '/recalls'], ['AI', '/ai'], ['Pricing', '/pricing']],
  },
  {
    title: 'Why Aku',
    links: [['Practice management software', '/optical-practice-management-software'], ['For groups', '/for/independent-groups'], ['Compare', '/compare'], ['Switching', '/switching'], ['Security', '/security'], ['About', '/about']],
  },
  {
    title: 'Resources',
    links: [['Guides', '/guides'], ['Blog', '/blog'], ['Free audit', '/audit'], ['Site map', '/sitemap'], ['Book a demo', demoUrl], ['Sign in', trialUrl]],
  },
];
export const legalLinks: [label: string, href: string][] = [['Privacy', '/privacy'], ['Terms', '/terms'], ['Cookies', '/cookies']];

export const tagline = 'Every other system remembers your practice. Aku works it.';
export const reassurance = 'Free migration from any system · No contract · Your data exportable on any day';

/** What £249 a month includes (home page offer and the pricing page). */
export const coreIncludes = [
  'Full PMS: unlimited staff and workstations, 25GB storage',
  'Migration from any system, done by hand, at no charge',
  'Recalls by WhatsApp, SMS and email, billed at cost with no markup',
  'Support, updates and your data exportable on any day',
  'AI Front Desk and AI Notes on from day one, free for your first 90 days',
  'Your price locked for as long as you stay subscribed',
  'Stay two years and the core system is yours for good',
];

export const guaranteeLine =
  'If the recall agent doesn’t book at least three times your monthly fee in exam revenue within ninety days, you don’t pay until it does.';

export type IconName =
  | 'arrow' | 'check' | 'calendar' | 'eye' | 'spark' | 'refresh' | 'play' | 'plus' | 'shield' | 'menu' | 'sun' | 'moon'
  | 'users' | 'phone' | 'academy' | 'chart' | 'megaphone' | 'clipboard' | 'lock' | 'server' | 'trash' | 'layers'
  | 'mail' | 'box' | 'receipt' | 'lens' | 'file' | 'grid' | 'x' | 'dash' | 'search' | 'clock' | 'pound' | 'ear'
  | 'database' | 'message' | 'tag' | 'download' | 'external' | 'chevron';
