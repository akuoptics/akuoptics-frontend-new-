import type { ReactNode } from 'react';
import { Icon } from './icon';
import { PageShell } from './ui';

export type LegalSection = { id: string; title: string; body: ReactNode };

/** Shared layout for privacy, terms and cookies: contents rail plus readable prose. */
export function LegalPage({
  title,
  updated,
  plainEnglish,
  sections,
}: {
  title: string;
  updated: string;
  plainEnglish?: ReactNode;
  sections: LegalSection[];
}) {
  return (
    <PageShell compact title={title} lead={<p className="text-[15px] font-medium text-subtle">Last updated: {updated}</p>}>
      <div className="mx-auto grid max-w-[1240px] gap-12 px-5 pb-20 sm:px-6 md:px-12 md:pb-28 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-20">
        <nav aria-label="On this page" className="hidden lg:sticky lg:top-10 lg:block lg:self-start">
          <p className="text-sm font-semibold text-ink">On this page</p>
          <ol className="mt-5 space-y-1 border-l border-line">
            {sections.map(s => (
              <li key={s.id}>
                <a href={`#${s.id}`} className="-ml-px block border-l-2 border-transparent py-1.5 pl-4 text-[15px] text-muted transition-colors hover:border-accent hover:text-ink">
                  {s.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="max-w-3xl">
          {plainEnglish && (
            <aside className="relative mb-14 overflow-hidden rounded-[20px] border border-accent/20 bg-accent-soft p-6 md:p-9">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent text-white dark:text-navy">
                  <Icon name="spark" className="h-5 w-5" />
                </span>
                <p className="text-sm font-semibold text-accent">In plain English</p>
              </div>
              <div className="mt-5 space-y-4 text-[17px] leading-relaxed">{plainEnglish}</div>
            </aside>
          )}

          <div className="legal-prose">
            {sections.map(s => (
              <section key={s.id} id={s.id} className="scroll-mt-8">
                <h2>{s.title}</h2>
                {s.body}
              </section>
            ))}
          </div>
        </div>
      </div>
    </PageShell>
  );
}

/** Postal address block used on privacy and terms. */
export function Address() {
  return (
    <address className="not-italic">
      Aku Optics Ltd
      <br />
      71–75 Shelton Street, Covent Garden, London, WC2H 9JQ, United Kingdom
    </address>
  );
}
