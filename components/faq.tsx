import { chevronClass } from './chevron';
import { Icon } from './icon';
import { Band, SectionHeading } from './ui';

type QA = { q: string; a: string; id?: string };

/** Questions as separate soft cards, built on <details> so they work without JavaScript. */
export function Faq({ items }: { items: QA[] }) {
  return (
    <div className="space-y-3">
      {items.map((item, i) => (
        <details
          key={item.q}
          id={item.id ? `faq-${item.id}` : undefined}
          className="group rounded-2xl bg-surface shadow-[var(--card-shadow)] transition-shadow open:shadow-[var(--card-shadow-hover)]"
          open={i === 0}
        >
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-2xl px-5 py-5 max-md:text-center text-[17px] font-semibold leading-snug tracking-[-0.01em] transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent md:px-7 md:py-6 md:text-[18px] [&::-webkit-details-marker]:hidden">
            <span aria-hidden="true" className="h-8 w-8 shrink-0 md:hidden" />
            <span className="flex-1">{item.q}</span>
            <span className={`${chevronClass(false)} group-open:hidden`}>
              <Icon name="chevron" className="h-4 w-4 [stroke-width:2.2]" />
            </span>
            <span className={`${chevronClass(true)} hidden group-open:flex`}>
              <Icon name="chevron" className="h-4 w-4 [stroke-width:2.2]" />
            </span>
          </summary>
          <p className="-mt-1 max-w-2xl px-5 pb-6 text-[15px] max-md:text-center leading-relaxed text-muted md:px-7 md:text-base">{item.a}</p>
        </details>
      ))}
    </div>
  );
}

/** "Questions" section: centred heading over the questions, plus FAQPage data for search. */
export function FaqSection({ title, items, alt = true }: { title: string; items: QA[]; alt?: boolean }) {
  const ld = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map(i => ({ '@type': 'Question', name: i.q, acceptedAnswer: { '@type': 'Answer', text: i.a } })),
  };
  // highlight the last word of the title, as the other headings do
  const words = title.split(' ');
  const last = words.pop();
  return (
    <Band alt={alt} id="faq">
      <div data-reveal>
        <SectionHeading
          eyebrow="Questions"
          title={
            <>
              {words.join(' ')} <span className="hl">{last}</span>
            </>
          }
        />
      </div>
      <div data-reveal className="mx-auto mt-10 max-w-3xl md:mt-12">
        <Faq items={items} />
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    </Band>
  );
}
