import type { ReactNode } from 'react';
import type { Crumb } from '@/content/pages';
import { FaqSection } from './faq';
import { Band, Closing, LinkCards, PageShell, Split } from './ui';

export type FeatureBlock = { title: ReactNode; lead: string; items: ReactNode[]; visual: ReactNode };

/** "Keep reading" links at the foot of a page. */
export function Related({ items, alt = false }: { items: { href: string; title: string; text: string }[]; alt?: boolean }) {
  return (
    <Band alt={alt}>
      <LinkCards items={items} cta="Read more" />
    </Band>
  );
}

/**
 * The prototype's feature page: introduction, three alternating feature
 * sections, questions, related pages and a closing call to action.
 */
export function FeaturePage({
  crumbs,
  title,
  lead,
  intro,
  blocks,
  faqTitle,
  faqs,
  related,
  closing,
}: {
  crumbs: Crumb[];
  title: ReactNode;
  lead: string;
  intro?: ReactNode;
  blocks: FeatureBlock[];
  faqTitle: string;
  faqs: { q: string; a: string }[];
  related: { href: string; title: string; text: string }[];
  closing?: { title: string; text: string };
}) {
  return (
    <PageShell crumbs={crumbs} title={title} lead={<p>{lead}</p>} cta intro={intro}>
      {blocks.map((b, i) => (
        <Band key={i} alt={i % 2 === 0}>
          <Split flip={i % 2 === 1} title={b.title} lead={b.lead} items={b.items} visual={b.visual} />
        </Band>
      ))}
      <FaqSection title={faqTitle} items={faqs} alt={blocks.length % 2 === 0} />
      <Related items={related} alt={blocks.length % 2 === 1} />
      <Closing {...closing} />
    </PageShell>
  );
}
