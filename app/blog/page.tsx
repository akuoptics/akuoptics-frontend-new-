import { ArticleHub } from '@/components/article';
import { Band, Closing, PageShell } from '@/components/ui';
import { pageInfo, pageMetadata, postList } from '@/content/pages';

export const metadata = pageMetadata('/blog');

export default function BlogPage() {
  return (
    <PageShell
      crumbs={pageInfo('/blog').crumbs}
      title={
        <>
          On running an <span className="hl">independent practice.</span>
        </>
      }
      lead={<p>Recalls, the phone, and where the money goes.</p>}
    >
      <Band alt>
        <ArticleHub items={postList} kind="Article" />
      </Band>
      <div className="pt-20 md:pt-28">
        <Closing />
      </div>
    </PageShell>
  );
}
