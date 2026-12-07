import { notFound } from 'next/navigation';
import { FaqSection } from '@/components/faq';
import { Icon } from '@/components/icon';
import { Band, CardGrid, Closing, PageShell, SectionHeading, VsRows } from '@/components/ui';
import { competitorList, pageInfo, pageMetadata } from '@/content/pages';
import { akuAdds } from '@/content/snippets';

export const dynamicParams = false;
export const generateStaticParams = () => competitorList.map(c => ({ slug: c.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  return pageMetadata(`/compare/${(await params).slug}`);
}

export default async function CompetitorPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = competitorList.find(x => x.slug === slug);
  if (!c) notFound();

  return (
    <PageShell
      crumbs={pageInfo(`/compare/${slug}`).crumbs}
      title={
        <>
          Aku Optics vs <span className="hl">{c.name}.</span>
        </>
      }
      lead={
        <p>
          A plain comparison for independent practices weighing up {c.name}. Their figures come from their own website, checked {c.date}.
        </p>
      }
      cta
    >
      <Band alt>
        <div data-reveal className="mx-auto max-w-3xl text-center">
          <h2 className="display-2">
            What <span className="hl">{c.name}</span> is.
          </h2>
          <p className="lead mt-5">{c.summary}</p>
          {c.suits && (
            <p className="lead mt-5">
              <strong className="text-ink">Who it suits.</strong> {c.suits}
            </p>
          )}
          <p className="mt-7 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 rounded-2xl bg-surface px-5 py-4 shadow-[var(--card-shadow)] text-sm text-muted">
            <Icon name="search" className="h-4 w-4 text-accent" />
            Source:{' '}
            <a href={c.sourceUrl} target="_blank" rel="noreferrer" className="font-semibold text-accent underline underline-offset-4">
              {c.sourceUrl}
            </a>
            . Checked {c.date}. Prices and features change, so confirm with {c.name} before you decide.
          </p>
        </div>
      </Band>

      <Band>
        <div data-reveal>
          <SectionHeading
            title={
              <>
                What each one <span className="hl">publishes.</span>
              </>
            }
          />
        </div>
        <VsRows themLabel={c.name} rows={c.rows.map(r => ({ label: r.label, them: r.them, aku: r.aku }))} />
      </Band>

      <Band alt>
        <div data-reveal>
          <SectionHeading
            title={
              <>
                The work a system of record <span className="hl">leaves to you.</span>
              </>
            }
          />
        </div>
        <CardGrid
          items={akuAdds.map((a, i) => ({ ...a, icon: (['refresh', 'phone', 'calendar'] as const)[i] }))}
        />
      </Band>

      <FaqSection
        alt={false}
        title="Switching questions."
        items={[
          { q: `Can you move my data from ${c.name}?`, a: 'Yes. We migrate you from your current system at no charge, and you check it before you go live.' },
          { q: 'Is Aku the cheapest option?', a: 'No. We are not the cheapest system, and we do not try to be.' },
          { q: 'Can I try Aku first?', a: 'Yes. 14 days in a demo practice, with no card needed until you go live.' },
        ]}
      />

      <p className="mx-auto max-w-[1240px] px-5 pb-4 text-center text-sm text-subtle sm:px-6 md:px-12">
        {c.name} is a trademark of its owner. This comparison is our own and is not endorsed by them.
      </p>
      <Closing />
    </PageShell>
  );
}
