import Link from 'next/link';
import { Icon } from '@/components/icon';
import { Band, Closing, PageShell } from '@/components/ui';
import { competitorList, pageInfo, pageMetadata } from '@/content/pages';

export const metadata = pageMetadata('/compare');

export default function ComparePage() {
  return (
    <PageShell
      crumbs={pageInfo('/compare').crumbs}
      title={
        <>
          How Aku compares, <span className="hl">with the sources.</span>
        </>
      }
      lead={<p>Every figure about another system comes from that supplier’s own website, with the date we checked it. We are not the cheapest system on this page.</p>}
    >
      <Band alt>
        <div data-reveal className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {competitorList.map(c => (
            <Link key={c.slug} href={`/compare/${c.slug}`} data-reveal-item className="card card-hover group flex flex-col p-6 max-md:items-center max-md:text-center md:p-7">
              <span className="label">Checked {c.date}</span>
              <h2 className="mt-3 text-[19px] font-semibold tracking-[-0.01em]">
                Aku vs <span className="transition-colors group-hover:text-accent">{c.name}</span>
              </h2>
              <p className="mt-3 flex-1 text-[17px] font-semibold text-muted">{c.price}</p>
              <span className="link-arrow mt-6">
                Compare
                <Icon className="h-4 w-4" />
              </span>
            </Link>
          ))}
        </div>
      </Band>
      <div className="pt-16 md:pt-24">
        <Closing />
      </div>
    </PageShell>
  );
}
