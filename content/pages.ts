import type { Metadata } from 'next';
import articles from './articles.json';
import competitors from './competitors.json';

/*
 * Every page on the site: its address, title, description, the search it is
 * built for, and its breadcrumb trail. Metadata, breadcrumbs, the site map page
 * and sitemap.xml are all generated from this list. Content from the
 * Aku Optics website prototype.
 */

export type Crumb = { name: string; href?: string };
export type PageInfo = {
  path: string;
  title: string;
  description: string;
  keyword: string;
  crumbs: Crumb[];
  /** The top-level nav item this page sits under (for the active state). */
  section?: string;
};

export type Competitor = (typeof competitors)[number];
export type Article = (typeof articles)[number];
export const competitorList: Competitor[] = competitors;
export const guideList: Article[] = articles.filter(a => a.kind === 'guide');
export const postList: Article[] = articles.filter(a => a.kind === 'blog');

const base: PageInfo[] = [
  { path: '/', title: 'AI Practice Management Software for Opticians | Aku Optics', description: 'AI-native practice management for UK independent opticians: diary, clinical records, dispensing, till and recalls worked every day. £249 a month, no contract.', keyword: 'practice management software for opticians', crumbs: [] },
  { path: '/platform', title: 'Platform | Aku Optics', description: 'Diary, clinical records, dispensing, till, stock and finance in one system.', keyword: 'opticians software', crumbs: [{ name: 'Platform' }] },
  { path: '/recalls', title: 'Recalls | Aku Optics', description: 'Recall reminders by WhatsApp, text, email and letter, worked every day.', keyword: 'patient recall software for opticians', crumbs: [{ name: 'Recalls' }] },
  { path: '/ai', title: 'AI | Aku Optics', description: 'AI built into the practice system: phone answering, diary intelligence and recalls.', keyword: 'AI phone answering for opticians', crumbs: [{ name: 'AI' }] },
  { path: '/pricing', title: 'Pricing | Aku Optics', description: 'Aku Core is £249 a month with no contract: diary, clinical records, dispensing, till, stock and recalls. Free migration. Add-ons priced separately.', keyword: 'optical practice management software pricing', crumbs: [{ name: 'Pricing' }] },
  { path: '/switching', title: 'Switching | Aku Optics', description: 'We move your patients, records and recalls from your current system at no charge.', keyword: 'switching optical practice software', crumbs: [{ name: 'Switching' }] },
  {
    path: '/optical-practice-management-software',
    title: 'Optical Practice Management Software | Aku Optics',
    description: 'Aku Optics is practice management software for UK independent opticians: diary, clinical records, dispensing, till, stock and recalls in one system.',
    keyword: 'optical practice management software',
    crumbs: [{ name: 'Practice management software' }],
  },
  {
    path: '/features/diary',
    title: 'Optician Diary and Appointment Software | Aku Optics',
    description: 'A diary for optical practices: day, week and month views, rota and clinics, a live queue and appointments colour-coded by status.',
    keyword: 'optician appointment software',
    crumbs: [{ name: 'Platform', href: '/platform' }, { name: 'Diary' }],
    section: '/platform',
  },
  {
    path: '/features/clinical-records',
    title: 'Optometry Clinical Records Software | Aku Optics',
    description: 'Clinical records for optical practices: pre-test, eye examination, contact lens and urgent eye care records, signed off and locked.',
    keyword: 'optometry clinical records software',
    crumbs: [{ name: 'Platform', href: '/platform' }, { name: 'Clinical records' }],
    section: '/platform',
  },
  {
    path: '/features/dispensing-epos',
    title: 'Optical Dispensing and EPOS Software | Aku Optics',
    description: 'Dispensing and EPOS for optical practices: dispensing queue, lab and contact lens orders, collections and a built-in till.',
    keyword: 'optical dispensing and EPOS software',
    crumbs: [{ name: 'Platform', href: '/platform' }, { name: 'Dispensing and EPOS' }],
    section: '/platform',
  },
  {
    path: '/for/independent-groups',
    title: 'Practice Management Software for Optical Groups | Aku Optics',
    description: 'For independent optical groups: every practice in one view, with head office, staff, services and an audit log.',
    keyword: 'practice management software for optical groups',
    crumbs: [{ name: 'For independent groups' }],
  },
  {
    path: '/compare',
    title: 'Optical Practice Management Software Compared | Aku Optics',
    description: 'How Aku Optics compares with the practice management systems UK independent opticians use, with every figure sourced and dated.',
    keyword: 'optical practice management software comparison',
    crumbs: [{ name: 'Compare' }],
  },
  { path: '/guides', title: 'Optical Practice Guides: GOS, DSPT and GDPR | Aku Optics', description: 'Plain guides for UK optical practice owners and managers: GOS claims, the DSPT, ICO registration and UK GDPR.', keyword: 'guides for optical practices', crumbs: [{ name: 'Guides' }] },
  { path: '/blog', title: 'Blog: Running an Independent Optical Practice | Aku Optics', description: 'Articles on recalls, missed calls and growing an independent optical practice.', keyword: 'optical practice blog', crumbs: [{ name: 'Blog' }] },
  { path: '/about', title: 'About Aku Optics | Software for Independent Opticians', description: 'Why Aku Optics exists: practice management software built for UK independent opticians.', keyword: 'Aku Optics', crumbs: [{ name: 'About' }] },
  {
    path: '/security',
    title: 'Security and Patient Data | Aku Optics',
    description: 'How Aku Optics handles patient data: UK hosting, ICO registration, access by role, an audit log and export on any day.',
    keyword: 'patient data security for opticians',
    crumbs: [{ name: 'Security' }],
  },
  { path: '/sitemap', title: 'Site Map | Aku Optics', description: 'Every page on the Aku Optics website, from the platform, recalls, AI and pricing to comparisons and guides, with what each page covers.', keyword: 'site map', crumbs: [{ name: 'Site map' }] },
  // pages kept from the live site
  // hidden: the audit page lives in app/_audit (out of routing). To restore, rename it back to app/audit and uncomment this line.
  // { path: '/audit', title: 'The Sleeping Revenue Audit | Aku Optics', description: 'See what is overdue in your patient file in about sixty seconds. No email needed for the estimate, and the full audit is free.', keyword: 'patient recall revenue audit', crumbs: [{ name: 'Free audit' }] },
  { path: '/privacy', title: 'Privacy notice | Aku Optics', description: 'How Aku Optics collects, uses and safeguards personal data, and how practices and patients exercise their rights under UK GDPR.', keyword: 'privacy notice', crumbs: [{ name: 'Privacy' }] },
  { path: '/terms', title: 'Terms of service | Aku Optics', description: 'The terms governing use of the Aku Optics website and practice management platform.', keyword: 'terms of service', crumbs: [{ name: 'Terms' }] },
  { path: '/cookies', title: 'Cookies | Aku Optics', description: 'This site is cookieless by design. No tracking cookies, no consent banner.', keyword: 'cookies', crumbs: [{ name: 'Cookies' }] },
];

const comparePages: PageInfo[] = competitorList.map(c => ({
  path: `/compare/${c.slug}`,
  title: `Aku Optics vs ${c.name}: Comparison for Independents`,
  description: `How Aku Optics compares with ${c.name} for UK independent opticians. Their figures come from their own website, checked ${c.date}.`,
  keyword: `${c.name} alternative`,
  crumbs: [{ name: 'Compare', href: '/compare' }, { name: c.name }],
  section: '/compare',
}));

const guideKeywords: Record<string, string> = {
  'how-to-submit-a-gos-3-claim': 'how to submit a GOS 3 claim',
  'dspt-for-opticians': 'DSPT for opticians',
  'ico-registration-and-gdpr-for-optical-practices': 'ICO registration and GDPR for opticians',
};
const shortTitle = (t: string) => t.split(':')[0].split(',')[0];
const articlePages: PageInfo[] = articles.map(a => {
  const guide = a.kind === 'guide';
  const hub = guide ? '/guides' : '/blog';
  return {
    path: `${hub}/${a.slug}`,
    // keep the brand suffix only when it still fits in what Google shows
    title: `${a.title} | Aku Optics`.length <= 60 ? `${a.title} | Aku Optics` : a.title,
    description: a.description,
    keyword: guide ? guideKeywords[a.slug] ?? a.title : 'patient recall revenue for opticians',
    crumbs: [{ name: guide ? 'Guides' : 'Blog', href: hub }, { name: shortTitle(a.title) }],
    section: hub,
  };
});

export const pageList: PageInfo[] = [...base, ...comparePages, ...articlePages];
export const pageInfo = (path: string): PageInfo => {
  const p = pageList.find(x => x.path === path);
  if (!p) throw new Error(`No page registered for ${path}`);
  return p;
};

const SITE = 'Aku Optics';
const SUFFIX = ' | Aku Optics';

/** Google shows about 155-160 characters of a description; trim long ones at a word. */
export function metaDescription(text: string, max = 155) {
  if (text.length <= max) return text;
  const cut = text.slice(0, max - 1);
  return `${cut.slice(0, cut.lastIndexOf(' ')).replace(/[,;:.]$/, '')}…`;
}

/** The headline on a page's social-sharing card (/og). */
function cardTitle(p: PageInfo) {
  if (p.path === '/') return 'Your practice, minus the busywork.';
  return p.title.endsWith(SUFFIX) ? p.title.slice(0, -SUFFIX.length) : p.title;
}

/** Social-sharing image for a page: a branded card with its title. */
export function ogImageUrl(p: PageInfo) {
  const eyebrow = p.path === '/' ? 'AI-native practice management' : (p.crumbs[0]?.name ?? SITE);
  return `/og?${new URLSearchParams({ title: cardTitle(p), eyebrow })}`;
}

/** Next.js metadata for a registered page: title, description, canonical, Open Graph and Twitter/X cards. */
export function pageMetadata(path: string): Metadata {
  const p = pageInfo(path);
  const description = metaDescription(p.description);
  const image = { url: ogImageUrl(p), width: 1200, height: 630, alt: cardTitle(p) };
  const isArticle = /^\/(guides|blog)\/./.test(path);
  return {
    title: { absolute: p.title },
    description,
    keywords: [p.keyword],
    alternates: { canonical: path },
    openGraph: {
      type: isArticle ? 'article' : 'website',
      siteName: SITE,
      locale: 'en_GB',
      url: path,
      title: p.title,
      description,
      images: [image],
    },
    twitter: { card: 'summary_large_image', title: p.title, description, images: [image.url] },
  };
}
