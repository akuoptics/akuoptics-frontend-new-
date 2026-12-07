import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { Header } from './header';
import { Icon } from './icon';
import { Swipe } from './swipe';
import type { Crumb } from '@/content/pages';
import { demoUrl, reassurance, trialUrl, type IconName } from './site';

/* ---------- backgrounds ---------- */

/** The hero's soft colour clouds. Place inside a `relative isolate` parent. */
export function Aurora({ className = '' }: { className?: string }) {
  return (
    <div aria-hidden="true" className={`aurora ${className}`}>
      <span className="a1 pausable" />
      <span className="a2 pausable" />
      <span className="a3 pausable" />
      <span className="a4" />
    </div>
  );
}

/** Page width used by every section. */
const container = 'mx-auto w-full max-w-[1240px] px-5 sm:px-6 md:px-12';

/* ---------- type ---------- */

/** Small pill label above a heading ("The platform", "Recalls"). */
export function Eyebrow({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <p className={`eyebrow ${className}`}>{children}</p>;
}

/** Section introduction: optional pill label, heading and lead. Centred by default. */
export function SectionHeading({
  title,
  lead,
  eyebrow,
  align = 'center',
  className = '',
  night = false,
}: {
  title: ReactNode;
  lead?: ReactNode;
  eyebrow?: ReactNode;
  align?: 'left' | 'center';
  className?: string;
  night?: boolean;
}) {
  const centre = align === 'center';
  return (
    <div className={`${centre ? 'mx-auto max-w-3xl text-center' : 'max-w-2xl max-lg:mx-auto max-lg:text-center'} ${className}`}>
      {eyebrow && <Eyebrow className="mb-5">{eyebrow}</Eyebrow>}
      <h2 className="display-2">{title}</h2>
      {lead && <div className={`lead mt-5 space-y-4 ${centre ? 'mx-auto' : 'max-lg:mx-auto'} max-w-2xl ${night ? 'muted-night' : ''}`}>{lead}</div>}
    </div>
  );
}

/* ---------- buttons ---------- */

const isInternal = (href: string) => href.startsWith('/') || href.startsWith('#');

/**
 * primary: navy (the brand book's button). secondary: white with a fine edge.
 * gold and ghost-night are for the always-dark panels, where amber is the one
 * warm accent on screen. "ghost" is kept as another name for secondary.
 */
export function Button({
  href,
  children,
  variant = 'primary',
  size,
  className = '',
}: {
  href: string;
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'gold' | 'ghost' | 'ghost-night';
  size?: 'sm';
  className?: string;
}) {
  const v = variant === 'ghost' ? 'secondary' : variant;
  const cls = `btn btn-${v} ${size === 'sm' ? 'btn-sm' : ''} ${className}`;
  if (isInternal(href)) {
    return (
      <Link href={href} className={cls}>
        {children}
      </Link>
    );
  }
  const external = href.startsWith('http') && !href.includes('app.akuoptics.co.uk');
  return (
    <a href={href} className={cls} {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}>
      {children}
    </a>
  );
}

export function ArrowLink({ href, children, className = '' }: { href: string; children: ReactNode; className?: string }) {
  const content = (
    <>
      {children}
      <Icon className="h-4 w-4" />
    </>
  );
  return isInternal(href) ? (
    <Link href={href} className={`link-arrow ${className}`}>
      {content}
    </Link>
  ) : (
    <a href={href} className={`link-arrow ${className}`}>
      {content}
    </a>
  );
}

/* ---------- lists ---------- */

/**
 * Ticked list. From lg up: a column of ticks. Below lg, where every section is
 * centred, the items become small centred pills so the ticks line up neatly.
 */
export function CheckList({ items, className = '', night = false }: { items: ReactNode[]; className?: string; night?: boolean }) {
  return (
    <ul className={`max-lg:flex max-lg:flex-wrap max-lg:justify-center max-lg:gap-2 lg:space-y-3 ${className}`}>
      {items.map((item, i) => (
        <li
          key={i}
          className={`flex gap-3 max-lg:items-center max-lg:gap-2 max-lg:rounded-full max-lg:px-3.5 max-lg:py-2 max-lg:text-[14px] max-lg:leading-snug ${
            night ? 'max-lg:bg-white/10' : 'max-lg:bg-chip'
          }`}
        >
          <span
            className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full max-lg:h-4 max-lg:w-4 lg:mt-[3px] ${
              night ? 'bg-[#6fa8ff]/15 text-[#8fc0ff]' : 'bg-accent-soft text-accent'
            }`}
          >
            <Icon name="check" className="h-3 w-3 [stroke-width:2.6] max-lg:h-2.5 max-lg:w-2.5" />
          </span>
          <span className="lg:leading-relaxed">{item}</span>
        </li>
      ))}
    </ul>
  );
}

/* ---------- product screenshots ---------- */

export function Screen({
  src,
  alt,
  caption,
  width = 2400,
  height = 1500,
  mobileSrc,
  className = '',
  priority = false,
  night = false,
}: {
  src: string;
  alt: string;
  caption?: string;
  width?: number;
  height?: number;
  /** Portrait image shown on phones instead (the prototype's diary-mobile). */
  mobileSrc?: { src: string; width: number; height: number };
  className?: string;
  priority?: boolean;
  night?: boolean;
}) {
  return (
    <figure className={className}>
      <div className="tilt-in relative">
        <div className="screen-glow" aria-hidden="true" />
        <div className="screen">
          {mobileSrc && (
            <Image src={mobileSrc.src} alt={alt} width={mobileSrc.width} height={mobileSrc.height} sizes="92vw" preload={priority} className="md:!hidden" />
          )}
          <Image
            src={src}
            alt={alt}
            width={width}
            height={height}
            sizes="(min-width: 1280px) 1100px, 92vw"
            preload={priority}
            className={mobileSrc ? 'max-md:!hidden' : ''}
          />
        </div>
      </div>
      {caption && <figcaption className={`mt-4 text-center text-sm leading-relaxed ${night ? 'muted-night' : 'text-subtle'}`}>{caption}</figcaption>}
    </figure>
  );
}

/* ---------- feature card ---------- */

export function FeatureCard({
  icon,
  title,
  children,
  index,
  className = '',
}: {
  icon: IconName;
  title: ReactNode;
  children: ReactNode;
  index?: string;
  className?: string;
}) {
  return (
    <div data-reveal-item className={`card card-hover p-6 max-md:text-center md:p-7 ${className}`}>
      <div className="flex items-start justify-between max-md:justify-center">
        <span className="icon-tile">
          <Icon name={icon} className="h-[22px] w-[22px]" />
        </span>
        {index && <span className="label">{index}</span>}
      </div>
      <h3 className="mt-5 text-[19px] font-semibold tracking-[-0.01em]">{title}</h3>
      <div className="mt-2 leading-relaxed text-muted">{children}</div>
    </div>
  );
}

/* ---------- closing call to action ---------- */

export function CtaBand({
  title,
  text,
  primary,
  secondary,
  note = reassurance,
}: {
  title: ReactNode;
  text: ReactNode;
  primary: { label: string; href: string };
  secondary?: { label: string; href: string };
  note?: string | null;
}) {
  return (
    <section className="px-3 pb-20 pt-6 md:px-6 md:pb-28">
      <div data-reveal className="night mx-auto max-w-[1440px] rounded-[28px] px-6 py-16 text-center md:rounded-[36px] md:px-16 md:py-24">
        <Aurora className="opacity-70" />
        {/* the Aku icon, large and faint, behind the message */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/aku/aku-icon-reversed.svg" alt="" width={392} height={328} aria-hidden="true" className="pointer-events-none absolute -right-24 -top-16 -z-10 w-[420px] opacity-[0.04] md:w-[560px]" />
        <h2 className="display-2 mx-auto max-w-3xl">{title}</h2>
        <p className="lead muted-night mx-auto mt-5 max-w-xl">{text}</p>
        <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
          <Button href={primary.href} variant="gold">
            {primary.label} <Icon className="h-4 w-4" />
          </Button>
          {secondary && (
            <Button href={secondary.href} variant="ghost-night">
              {secondary.label}
            </Button>
          )}
        </div>
        {note && (
          <ul className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-[#b7c6dc]">
            {note.split(' · ').map(n => (
              <li key={n} className="flex items-center gap-2">
                <Icon name="check" className="h-4 w-4 text-[#8fc0ff]" />
                {n}
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}

/* ---------- breadcrumbs ---------- */

export function Breadcrumbs({ crumbs, centre = false }: { crumbs: Crumb[]; centre?: boolean }) {
  if (!crumbs.length) return null;
  const trail: Crumb[] = [{ name: 'Home', href: '/' }, ...crumbs];
  const ld = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, ...(c.href ? { item: `https://akuoptics.co.uk${c.href}` } : {}) })),
  };
  return (
    <nav aria-label="Breadcrumb" className="text-sm text-subtle">
      <ol className={`flex flex-wrap items-center gap-x-1.5 gap-y-1 ${centre ? 'justify-center' : ''}`}>
        {trail.map((c, i) => (
          <li key={i} className="flex items-center gap-1.5">
            {i > 0 && <Icon name="chevron" className="h-3.5 w-3.5 -rotate-90 opacity-60" />}
            {c.href && i < trail.length - 1 ? (
              <Link href={c.href} className="font-medium transition-colors hover:text-accent">
                {c.name}
              </Link>
            ) : (
              <span aria-current="page" className="font-medium text-ink">
                {c.name}
              </span>
            )}
          </li>
        ))}
      </ol>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    </nav>
  );
}

/* ---------- calls to action ---------- */

/** Start free trial + Book a demo, the standard pair. Full width on phones. */
export function CtaRow({ className = '' }: { className?: string }) {
  return (
    <div className={`flex flex-col gap-3 sm:flex-row ${className}`}>
      <Button href={trialUrl}>
        Start free trial <Icon className="h-4 w-4" />
      </Button>
      <Button href={demoUrl} variant="secondary">
        Book a demo
      </Button>
    </div>
  );
}

/** Small reassurance ticks under a call to action. */
export function Ticks({ items, className = '' }: { items: string[]; className?: string }) {
  return (
    <ul className={`flex flex-wrap gap-x-6 gap-y-2 text-[15px] text-muted max-md:justify-center ${className}`}>
      {items.map(t => (
        <li key={t} className="flex items-center gap-2">
          <Icon name="check" className="h-4 w-4 text-accent" />
          {t}
        </li>
      ))}
    </ul>
  );
}

/** The closing panel, in the hero's night style. */
export function Closing({
  title = 'Your practice, minus the busywork.',
  text = 'Try Aku on demo data for 14 days. When you are ready, we move your patients across.',
}: {
  title?: string;
  text?: string;
}) {
  // highlight the second half of the sentence, as the headlines do
  const cut = title.search(/[,.] /);
  const head = cut > 0 ? title.slice(0, cut + 1) : title;
  const tail = cut > 0 ? title.slice(cut + 1) : '';
  return (
    <CtaBand
      title={
        <>
          {head}
          {tail && <span className="text-[#8fc0ff]">{tail}</span>}
        </>
      }
      text={text}
      primary={{ label: 'Start free trial', href: trialUrl }}
      secondary={{ label: 'Book a demo', href: demoUrl }}
      note="Free migration · No contract · Export your data any day"
    />
  );
}

/* ---------- section layouts ---------- */

/**
 * A page section. Plain bands sit on the page; `alt` bands are drawn as a large
 * rounded tinted panel with a margin round it, so the page reads as a set of
 * distinct blocks rather than stripes.
 */
export function Band({ children, alt = false, id, className = '' }: { children: ReactNode; alt?: boolean; id?: string; className?: string }) {
  if (alt) {
    return (
      <section id={id} className="relative px-3 py-2 md:px-6 md:py-3">
        <div className={`panel mx-auto max-w-[1440px] py-16 md:py-24 ${className}`}>
          <div className={container}>{children}</div>
        </div>
      </section>
    );
  }
  return (
    <section id={id} className={`relative py-16 md:py-24 ${className}`}>
      <div className={container}>{children}</div>
    </section>
  );
}

/** Product visual on its soft gridded backdrop. */
export function Stage({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`stage p-4 sm:p-8 md:p-10 ${className}`}>{children}</div>;
}

/** Text on one side, a product visual on its stage on the other. */
export function Split({
  title,
  lead,
  eyebrow,
  items,
  link,
  visual,
  flip = false,
  children,
}: {
  title: ReactNode;
  lead?: ReactNode;
  eyebrow?: ReactNode;
  items?: ReactNode[];
  link?: [label: string, href: string];
  visual?: ReactNode;
  flip?: boolean;
  children?: ReactNode;
}) {
  return (
    <div data-reveal className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-16">
      {/* phones and tablets: the text is centred; beside the visual (lg up) it reads from the left */}
      <div className={`max-lg:mx-auto max-lg:max-w-2xl max-lg:text-center ${flip ? 'lg:order-2' : ''}`}>
        {eyebrow && <Eyebrow className="mb-5">{eyebrow}</Eyebrow>}
        <h2 className="display-2">{title}</h2>
        {lead && <p className="lead mt-5 max-w-xl max-lg:mx-auto">{lead}</p>}
        {items && (
          <CheckList
            items={items}
            className="mt-7 max-w-xl text-base text-muted max-lg:mx-auto lg:text-[17px] [&_strong]:font-semibold [&_strong]:text-ink"
          />
        )}
        {children}
        {link && (
          <ArrowLink href={link[1]} className="mt-8">
            {link[0]}
          </ArrowLink>
        )}
      </div>
      {visual && <Stage className={flip ? 'lg:order-1' : ''}>{visual}</Stage>}
    </div>
  );
}

/** Numbered step badge (switching, how it works). */
export function StepBadge({ n }: { n: string }) {
  return (
    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-navy text-[15px] font-bold text-white shadow-[0_8px_18px_-8px_rgba(6,29,62,0.6)] dark:bg-white dark:text-navy">
      {Number(n) || n}
    </span>
  );
}

/**
 * Grid of simple cards: optional icon, step number or tag above a title and text.
 * Phones: the cards become a swipeable row, so a section shows one tidy card
 * at a time instead of a long column of text.
 */
export function CardGrid({
  items,
  cols = 3,
}: {
  items: { title: string; text: ReactNode; icon?: IconName; step?: string; tag?: ReactNode }[];
  cols?: 2 | 3 | 4;
  /** Kept for older call sites: phones always swipe now. */
  layout?: 'swipe' | 'list';
}) {
  const grid = { 2: 'sm:grid-cols-2', 3: 'sm:grid-cols-2 lg:grid-cols-3', 4: 'sm:grid-cols-2 lg:grid-cols-4' }[cols];
  return (
    <Swipe className={`mt-8 md:mt-14 md:gap-5 ${grid}`}>
      {items.map(it => (
        <div key={it.title} data-reveal-item className="card card-hover p-5 max-md:text-center md:p-7">
          <div>
            {it.icon && (
              <span className="icon-tile mb-4 shrink-0 md:mb-5">
                <Icon name={it.icon} className="h-[22px] w-[22px]" />
              </span>
            )}
            {it.step && (
              <span className="mb-4 block md:mb-5">
                <StepBadge n={it.step} />
              </span>
            )}
            <div className="min-w-0">
              {it.tag && <div className="mb-3">{it.tag}</div>}
              <h3 className="text-[17px] font-semibold leading-snug tracking-[-0.01em] md:text-[19px]">{it.title}</h3>
              <div className="mt-1.5 text-[15px] leading-relaxed text-muted md:mt-2 md:text-base">{it.text}</div>
            </div>
          </div>
        </div>
      ))}
    </Swipe>
  );
}

/** Cards that link to another page. */
export function LinkCards({ items, cta = 'See more', cols = 3 }: { items: { href: string; title: string; text: string; tag?: string }[]; cta?: string; cols?: 3 | 4 }) {
  return (
    <Swipe label="Pages" className={`mt-8 md:mt-14 md:gap-5 md:grid-cols-2 ${cols === 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-3'}`}>
      {items.map(it => (
        <Link key={it.href} href={it.href} data-reveal-item className="card card-hover group flex flex-col p-5 max-md:items-center max-md:text-center md:p-7">
          {it.tag && <span className="label mb-3">{it.tag}</span>}
          <h3 className="text-[17px] font-semibold leading-snug tracking-[-0.01em] transition-colors group-hover:text-accent md:text-[19px]">{it.title}</h3>
          <p className="mt-2 flex-1 text-[15px] leading-relaxed text-muted md:text-base">{it.text}</p>
          <span className="link-arrow mt-5 text-[15px]">
            {cta}
            <Icon className="h-4 w-4" />
          </span>
        </Link>
      ))}
    </Swipe>
  );
}

const AkuMark = ({ className = '' }: { className?: string }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img src="/aku/aku-icon-reversed.svg" alt="" width={392} height={328} className={`w-auto ${className}`} />
);

/**
 * "A system of record" versus "Aku", row by row. Desktop: a comparison table
 * with the Aku column raised in navy. Phones: one small card per row.
 */
export function VsRows({ rows, themLabel = 'A system of record' }: { rows: { label: string; them: ReactNode; aku: ReactNode }[]; themLabel?: string }) {
  const navyCell = 'bg-navy text-[#c9d6ea] dark:bg-[#0f2a55] [&_strong]:font-semibold [&_strong]:text-white';
  return (
    <div data-reveal className="mt-10 md:mt-14">
      {/* desktop and tablet */}
      <div className="hidden rounded-[24px] bg-surface p-3 pl-8 shadow-[var(--card-shadow)] md:grid md:grid-cols-[0.7fr_1fr_1.15fr]">
        <div />
        <div className="label flex items-end px-6 pb-4">{themLabel}</div>
        <div className={`${navyCell} flex items-center gap-2.5 rounded-t-[18px] px-7 pb-4 pt-6 text-[15px] font-semibold text-white`}>
          <AkuMark className="h-5" /> With Aku
        </div>
        {rows.map((r, i) => {
          const last = i === rows.length - 1;
          return (
            <div key={r.label} data-reveal-item className="contents">
              <h3 className="flex items-center border-t border-line py-6 pr-4 text-[17px] font-semibold tracking-[-0.01em]">{r.label}</h3>
              <div className="flex gap-3 border-t border-line px-6 py-6 text-[15px] leading-relaxed text-muted">
                <Icon name="x" className="mt-1 h-4 w-4 shrink-0 text-subtle/70" />
                <div>{r.them}</div>
              </div>
              <div className={`${navyCell} flex gap-3 border-t border-white/10 px-7 py-6 text-[15px] leading-relaxed ${last ? 'rounded-b-[18px]' : ''}`}>
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#6fa8ff]/20 text-[#9cc3ff]">
                  <Icon name="check" className="h-3 w-3 [stroke-width:2.6]" />
                </span>
                <div>{r.aku}</div>
              </div>
            </div>
          );
        })}
      </div>

      {/* phones: one card per row, swiped */}
      <div className="md:hidden">
        <Swipe label="Comparison">
        {rows.map(r => (
          <div key={r.label} data-reveal-item className="card flex flex-col p-5 text-center">
            <h3 className="text-[17px] font-semibold tracking-[-0.01em]">{r.label}</h3>
            <p className="mb-4 mt-2.5 flex justify-center gap-2.5 text-[15px] leading-relaxed text-subtle">
              <Icon name="x" className="mt-1 h-4 w-4 shrink-0 opacity-70" />
              <span>{r.them}</span>
            </p>
            <div className={`${navyCell} mt-auto flex justify-center gap-2.5 rounded-xl p-4 text-[15px] leading-relaxed`}>
              <AkuMark className="mt-0.5 h-4 shrink-0" />
              <div>{r.aku}</div>
            </div>
          </div>
        ))}
        </Swipe>
      </div>
    </div>
  );
}

/* ---------- inner page shell ---------- */

/** Header, a soft page-top wash, breadcrumbs and the page introduction, for every page except home. */
export function PageShell({
  title,
  lead,
  intro,
  children,
  crumbs = [],
  cta = false,
  compact = false,
  align = 'center',
}: {
  title: ReactNode;
  lead?: ReactNode;
  /** Extra content inside the introduction (a screenshot, the audit calculator…). */
  intro?: ReactNode;
  children?: ReactNode;
  crumbs?: Crumb[];
  /** Show Start free trial + Book a demo under the lead. */
  cta?: boolean;
  compact?: boolean;
  align?: 'left' | 'center';
}) {
  const centre = align === 'center';
  return (
    <div className="relative isolate">
      <Header sticky />
      <main id="main">
        <section className="page-hero">
          <div className={`${container} ${compact ? 'pb-12 pt-8 md:pb-16 md:pt-14' : 'pb-14 pt-8 md:pb-20 md:pt-16'}`}>
            <Breadcrumbs crumbs={crumbs} centre={centre} />
            <div className={`${centre ? 'mx-auto max-w-4xl text-center' : 'max-w-4xl max-md:mx-auto max-md:text-center'} ${crumbs.length ? 'mt-8 md:mt-10' : 'mt-4 md:mt-8'}`}>
              <h1 className="display-1">{title}</h1>
              {lead && <div className={`lead mt-5 max-w-2xl md:mt-6 ${centre ? 'mx-auto' : 'max-md:mx-auto'}`}>{lead}</div>}
              {cta && <CtaRow className={`mt-8 ${centre ? 'sm:justify-center' : ''}`} />}
            </div>
            {intro}
          </div>
        </section>
        {children}
      </main>
    </div>
  );
}

/**
 * "<strong>Label.</strong> rest": bold-led list items. Below lg only the bold
 * point shows, so the centred lists stay short; the explanation is there from lg up.
 */
export const lead = (label: string, rest: string) => (
  <>
    <strong>{label}</strong> <span className="max-lg:hidden">{rest}</span>
  </>
);
