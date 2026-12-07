import { ArticleHub } from '@/components/article';
import { Band, Closing, PageShell } from '@/components/ui';
import { guideList, pageInfo, pageMetadata } from '@/content/pages';

export const metadata = pageMetadata('/guides');

export default function GuidesPage() {
  return (
    <PageShell
      crumbs={pageInfo('/guides').crumbs}
      title={
        <>
          Plain guides for <span className="hl">practice owners.</span>
        </>
      }
      lead={<p>The admin nobody trained you for, written down properly. Free to read, no sign-up.</p>}
    >
      <Band alt>
        <ArticleHub items={guideList} kind="Guide" />
      </Band>
      <div className="pt-20 md:pt-28">
        <Closing />
      </div>
    </PageShell>
  );
}
