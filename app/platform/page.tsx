import { ClinicalShot, DiaryHeroShot } from '@/components/diary-shot';
import { DashPanel, StatusPanel } from '@/components/panels';
import { ArrowLink, Band, CardGrid, Closing, PageShell, SectionHeading, Split } from '@/components/ui';
import { pageInfo, pageMetadata } from '@/content/pages';

export const metadata = pageMetadata('/platform');

export default function PlatformPage() {
  return (
    <PageShell
      crumbs={pageInfo('/platform').crumbs}
      title={
        <>
          One record. From sight test to <span className="hl">collection.</span>
        </>
      }
      lead={<p>Book it, test it, dispense it, take the money. Nothing gets typed twice.</p>}
      cta
      intro={<DiaryHeroShot />}
    >
      <Band alt>
        <Split
          title={
            <>
              The whole week, <span className="hl">one screen.</span>
            </>
          }
          lead="Colour shows where every appointment stands, from booked to completed."
          items={['Day, week and month views', 'Rota and clinics for every practitioner', 'A live queue of who is waiting', 'No-shows listed, with who has been contacted', 'Drag an appointment to move it']}
          link={['More on the diary', '/features/diary']}
          visual={<StatusPanel />}
        />
      </Band>

      <Band>
        <Split
          flip
          title={
            <>
              Every record, <span className="hl">signed off.</span>
            </>
          }
          lead="All record types together on the patient file, newest first."
          items={['Pre-test, eye examination and contact lens records', 'Urgent eye care and outside prescriptions', 'Records lock once they are signed off', 'A history behind every record']}
          link={['More on clinical records', '/features/clinical-records']}
          visual={<ClinicalShot />}
        />
      </Band>

      <Band alt>
        <Split
          title={
            <>
              From the prescription <span className="hl">to the collection.</span>
            </>
          }
          lead="The dispense starts from the record, so the prescription is never retyped."
          items={['Dispensing queue, drafts and approvals', 'Lab orders and contact lens orders', 'A ready for collection list', 'Till for payments and receipts']}
          link={['More on dispensing and EPOS', '/features/dispensing-epos']}
          visual={<DashPanel />}
        />
      </Band>

      <Band>
        <div data-reveal>
          <SectionHeading
            title={
              <>
                Everything else <span className="hl">a practice runs on.</span>
              </>
            }
          />
        </div>
        <CardGrid
          cols={4}
          items={[
            { icon: 'users', title: 'Patients', text: 'Patient book, new patients and patient queries.' },
            { icon: 'tag', title: 'Stock', text: 'Frames and lenses counted, low stock flagged.' },
            { icon: 'pound', title: 'Finance', text: 'Takings, and what is still owed.' },
            { icon: 'chart', title: 'Analytics', text: 'Sales, brand and product performance, recalls and team KPIs.' },
            { icon: 'mail', title: 'Messages', text: 'Text, email, WhatsApp and letters, with templates and segments.' },
            { icon: 'grid', title: 'Head office', text: 'Clinics, staff and services across every branch.' },
            { icon: 'lock', title: 'Audit log', text: 'Who did what, and when.' },
            { icon: 'clipboard', title: 'Tasks', text: 'Jobs for the team, tracked to done.' },
          ]}
        />
        <div className="mt-10 text-center">
          <ArrowLink href="/pricing">See everything in Core</ArrowLink>
        </div>
      </Band>

      <Closing title="See it running a practice like yours." text="Your trial starts with a full sample practice: patients, clinics, takings and stock." />
    </PageShell>
  );
}
