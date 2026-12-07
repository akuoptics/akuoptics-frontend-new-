import Link from 'next/link';
import { Band, PageShell } from '@/components/ui';
import { pageInfo, pageList, pageMetadata } from '@/content/pages';

export const metadata = pageMetadata('/sitemap');

export default function SiteMapPage() {
  const rows = pageList.filter(p => p.path !== '/sitemap');
  return (
    <PageShell
      crumbs={pageInfo('/sitemap').crumbs}
      title={
        <>
          Every page, and <span className="hl">what it is for.</span>
        </>
      }
      lead={<p>One page per search. Each has its own title, description, heading and structured data.</p>}
    >
      <Band alt>
        <div className="card overflow-x-auto">
          <table className="w-full min-w-[760px] border-collapse text-left text-[15px]">
            <thead>
              <tr className="border-b border-line">
                {['URL', 'Search it is built for', 'Title tag', 'Length'].map(h => (
                  <th key={h} scope="col" className="px-5 py-4 text-sm font-semibold text-subtle">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map(p => (
                <tr key={p.path} className="border-t border-line align-top transition-colors hover:bg-surface-muted">
                  <td className="px-5 py-3.5">
                    <Link href={p.path} className="text-[14px] font-semibold text-accent hover:underline">
                      {p.path}
                    </Link>
                  </td>
                  <td className="px-5 py-3.5 text-muted">{p.keyword}</td>
                  <td className="px-5 py-3.5">{p.title}</td>
                  <td className="tabular px-5 py-3.5 text-[14px] text-subtle">{p.title.length}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Band>
    </PageShell>
  );
}
