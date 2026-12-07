import { Related } from '@/components/feature-page';
import { Band, CardGrid, Closing, PageShell, SectionHeading } from '@/components/ui';
import { pageInfo, pageMetadata } from '@/content/pages';

export const metadata = pageMetadata('/security');

export default function SecurityPage() {
  return (
    <PageShell
      crumbs={pageInfo('/security').crumbs}
      title={
        <>
          Your patients&apos; data, <span className="hl">handled properly.</span>
        </>
      }
      lead={<p>Ask us hard questions about this. You should be asking everyone.</p>}
    >
      <Band alt>
        <div data-reveal>
          <SectionHeading
            title={
              <>
                The basics, <span className="hl">done right.</span>
              </>
            }
          />
        </div>
        <CardGrid
          items={[
            { icon: 'server', title: 'UK hosted', text: 'Patient data is hosted in the UK.' },
            { icon: 'shield', title: 'Registered with the ICO', text: 'Aku Optics is registered as a data controller.' },
            { icon: 'users', title: 'Access by role', text: 'Staff see only what their role allows.' },
            { icon: 'lock', title: 'An audit log', text: 'Every change is recorded, with who made it and when.' },
            { icon: 'download', title: 'Yours to take', text: 'Export your patient data any day.' },
            { icon: 'phone', title: 'Calls disclosed', text: 'Callers are told when the AI phone records a call.' },
          ]}
        />
      </Band>
      <Related
        items={[
          { href: '/guides/dspt-for-opticians', title: 'Guide: the DSPT', text: 'What it is and how to get through it.' },
          { href: '/guides/ico-registration-and-gdpr-for-optical-practices', title: 'Guide: ICO and UK GDPR', text: 'What a practice needs to do.' },
          { href: '/about', title: 'About us', text: 'What we will never do.' },
        ]}
      />
      <Closing />
    </PageShell>
  );
}
