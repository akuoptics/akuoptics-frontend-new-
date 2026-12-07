import { DiaryShot } from '@/components/diary-shot';
import { FeaturePage } from '@/components/feature-page';
import { DashPanel, StatusPanel } from '@/components/panels';
import { pageInfo, pageMetadata } from '@/content/pages';

export const metadata = pageMetadata('/features/dispensing-epos');

export default function DispensingPage() {
  return (
    <FeaturePage
      crumbs={pageInfo('/features/dispensing-epos').crumbs}
      title={
        <>
          Dispensing and EPOS, <span className="hl">on the same record.</span>
        </>
      }
      lead="From the prescription to the collection, with the till built in."
      blocks={[
        {
          title: (
            <>
              Start from <span className="hl">the prescription.</span>
            </>
          ),
          lead: 'The dispensing optician picks up where the optometrist finished.',
          items: ['A dispensing queue', 'Drafts you can come back to', 'Approvals before an order goes'],
          visual: <DashPanel />,
        },
        {
          title: (
            <>
              Know where <span className="hl">every job is.</span>
            </>
          ),
          lead: 'Lab jobs and contact lens orders are tracked until the patient has them.',
          items: ['Lab orders', 'Contact lens orders', 'A ready for collection list'],
          visual: <StatusPanel />,
        },
        {
          title: (
            <>
              Take the money <span className="hl">in the same system.</span>
            </>
          ),
          lead: 'No second system to reconcile at the end of the day.',
          items: ['Payments and receipts', 'Takings and what is outstanding, today', 'Stock counted, with low stock flagged'],
          visual: <DiaryShot />,
        },
      ]}
      faqTitle="Dispensing questions."
      faqs={[
        { q: 'Is the till a separate system?', a: 'No. The till is built into Aku.' },
        { q: 'Can I track lab jobs?', a: 'Yes. Lab orders are tracked through to collection.' },
        { q: 'Does it handle contact lens orders?', a: 'Yes. Contact lens orders have their own list.' },
      ]}
      related={[
        { href: '/features/clinical-records', title: 'Clinical records', text: 'Where the dispense starts.' },
        { href: '/platform', title: 'The platform', text: 'Everything in Core.' },
        { href: '/pricing', title: 'Pricing', text: 'One price, no contract.' },
      ]}
    />
  );
}
