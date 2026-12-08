import { Icon } from '@/components/icon';
import { Button, PageShell } from '@/components/ui';

export default function NotFound() {
  return (
    <PageShell
      title={
        <>
          This page is <span className="hl">not on file.</span>
        </>
      }
      lead={<p>The link may be old, or the page has moved. Everything else is where you left it.</p>}
      intro={
        <div className="mt-10 flex flex-wrap gap-3 pb-16">
          <Button href="/">
            Back to the home page <Icon className="h-4 w-4" />
          </Button>
          <Button href="/sitemap" variant="ghost">
            Browse the site map
          </Button>
        </div>
      }
    />
  );
}
