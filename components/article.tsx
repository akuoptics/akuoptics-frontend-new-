import Link from 'next/link';
import type { Article } from '@/content/pages';
import { Related } from './feature-page';
import { Icon } from './icon';
import { Band, Closing, PageShell } from './ui';

/** A guide or blog post: introduction, the article itself, related pages and a closing call to action. */
export function ArticlePage({ article, crumbs }: { article: Article; crumbs: { name: string; href?: string }[] }) {
  const guide = article.kind === 'guide';
  const hub = guide ? '/guides' : '/blog';
  const ld = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.description,
    dateModified: article.updated,
    author: { '@type': 'Organization', name: 'Aku Optics' },
  };
  return (
    <PageShell
      crumbs={crumbs}
      title={article.title}
      lead={
        <>
          <p>{article.description}</p>
          <p className="mt-6 flex items-center justify-center gap-2 text-sm font-medium text-subtle">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/aku/aku-icon-colour.svg" alt="" width={392} height={328} className="h-5 w-auto dark:hidden" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/aku/aku-icon-reversed.svg" alt="" width={392} height={328} className="hidden h-5 w-auto dark:block" />
            By Aku Optics · Updated {article.updated}
          </p>
        </>
      }
      compact
    >
      <Band alt className="!pt-16">
        <article className="article-prose mx-auto max-w-[44rem]" dangerouslySetInnerHTML={{ __html: article.html }} />
      </Band>
      <Related
        items={[
          { href: '/recalls', title: 'Recalls', text: 'Overdue patients chased every day.' },
          { href: hub, title: `All ${guide ? 'guides' : 'blog'}`, text: 'More for practice owners and managers.' },
          { href: '/optical-practice-management-software', title: 'What Aku does', text: 'One system for the whole practice.' },
        ]}
      />
      <Closing />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    </PageShell>
  );
}

/** Index of guides or posts. */
export function ArticleHub({ items, kind }: { items: Article[]; kind: 'Guide' | 'Article' }) {
  return (
    <div data-reveal className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
      {items.map(a => {
        const href = `${a.kind === 'guide' ? '/guides' : '/blog'}/${a.slug}`;
        return (
          <Link key={a.slug} href={href} data-reveal-item className="card card-hover group flex flex-col overflow-hidden">
            <div className="relative h-36 overflow-hidden bg-gradient-to-br from-[#0a2350] via-[#1f63e0] to-[#df9a3e]">
              <div className="dot-grid absolute inset-0 opacity-40" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/aku/aku-icon-reversed.svg" alt="" width={392} height={328} className="absolute -bottom-6 -right-4 w-36 opacity-25 transition-transform duration-500 group-hover:scale-110" />
              <span className="absolute left-6 top-6 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-white backdrop-blur">
                {a.cluster || kind}
              </span>
            </div>
            <div className="flex flex-1 flex-col p-6 max-md:items-center max-md:text-center md:p-7">
              <h2 className="text-[19px] font-semibold leading-snug tracking-[-0.01em] transition-colors group-hover:text-accent">{a.title}</h2>
              <p className="mt-3 flex-1 leading-relaxed text-muted">{a.description}</p>
              <span className="link-arrow mt-6">
                Read the {kind.toLowerCase()}
                <Icon className="h-4 w-4" />
              </span>
            </div>
          </Link>
        );
      })}
    </div>
  );
}
