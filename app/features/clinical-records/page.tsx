import { ClinicalShot, DiaryShot } from '@/components/diary-shot';
import { FeaturePage } from '@/components/feature-page';
import { DashPanel, StatusPanel } from '@/components/panels';
import { pageInfo, pageMetadata } from '@/content/pages';

export const metadata = pageMetadata('/features/clinical-records');

export default function ClinicalRecordsPage() {
  return (
    <FeaturePage
      crumbs={pageInfo('/features/clinical-records').crumbs}
      title={
        <>
          Clinical records your optometrists <span className="hl">can sign off.</span>
        </>
      }
      lead="Every record type on the patient file, newest first, with a history behind each one."
      blocks={[
        {
          title: (
            <>
              One file. <span className="hl">Every visit.</span>
            </>
          ),
          lead: 'The optometrist opens the patient and everything is there.',
          items: ['Pre-test', 'Eye examination', 'Contact lens records', 'Urgent eye care', 'Outside prescriptions'],
          visual: (
            <>
              <ClinicalShot />
              <div className="md:hidden">
                <StatusPanel />
              </div>
            </>
          ),
        },
        {
          title: (
            <>
              Locked when <span className="hl">it is done.</span>
            </>
          ),
          lead: 'A record is in progress until the clinician signs it off. After that it is locked.',
          items: ['In progress and signed off, counted separately', 'A history on every record', 'Recall set from the record'],
          visual: <DashPanel />,
        },
        {
          title: (
            <>
              Straight through <span className="hl">to dispensing.</span>
            </>
          ),
          lead: 'The dispense starts from the record, so the prescription is never retyped.',
          items: ['Dispense from the prescription', 'Lab and contact lens orders', 'A ready for collection list'],
          visual: <DiaryShot />,
        },
      ]}
      faqTitle="Clinical record questions."
      faqs={[
        { q: 'Which records does Aku hold?', a: 'Pre-test, eye examination, contact lens, urgent eye care and outside prescription records.' },
        { q: 'What happens when a record is signed off?', a: 'It is locked, and its history is kept.' },
        { q: 'Does the AI write clinical records?', a: 'No. A clinician signs off every record.' },
      ]}
      related={[
        { href: '/features/dispensing-epos', title: 'Dispensing and EPOS', text: 'From the prescription to the collection.' },
        { href: '/features/diary', title: 'Diary', text: 'The week on one screen.' },
        { href: '/guides/how-to-submit-a-gos-3-claim', title: 'Guide: GOS 3 claims', text: 'How to submit one without it coming back.' },
      ]}
    />
  );
}
