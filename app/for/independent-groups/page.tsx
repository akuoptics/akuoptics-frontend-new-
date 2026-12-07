import { DiaryShot } from '@/components/diary-shot';
import { FeaturePage } from '@/components/feature-page';
import { DashPanel, StatusPanel } from '@/components/panels';
import { pageInfo, pageMetadata } from '@/content/pages';

export const metadata = pageMetadata('/for/independent-groups');

export default function GroupsPage() {
  return (
    <FeaturePage
      crumbs={pageInfo('/for/independent-groups').crumbs}
      title={
        <>
          One view of <span className="hl">every practice.</span>
        </>
      }
      lead="For groups with a head office and more than one door."
      blocks={[
        {
          title: (
            <>
              See <span className="hl">every branch.</span>
            </>
          ),
          lead: 'Clinics, staff and services are managed in one place.',
          items: ['Head office view across clinics', 'Staff and what each role can see', 'Services set once, used everywhere'],
          visual: <DashPanel />,
        },
        {
          title: (
            <>
              The same figures <span className="hl">in every practice.</span>
            </>
          ),
          lead: 'Analytics are worked out the same way for every branch.',
          items: ['Sales and takings', 'Brand and product performance', 'Recalls and team KPIs'],
          visual: <StatusPanel />,
        },
        {
          title: (
            <>
              Who did what, <span className="hl">and when.</span>
            </>
          ),
          lead: 'Every change is written to an audit log.',
          items: ['An audit log you can search', 'Staff training tracked in the system', 'Recalls worked the same way in every practice'],
          visual: <DiaryShot />,
        },
      ]}
      faqTitle="Questions from groups."
      faqs={[
        { q: 'Can I manage several practices?', a: 'Yes. Head office sees clinics, staff and services across the group.' },
        { q: 'Can staff see only their own practice?', a: 'Staff see what their role allows.' },
        { q: 'How is a group priced?', a: 'Talk to us. Core is £249 a month for a practice.' },
      ]}
      related={[
        { href: '/platform', title: 'The platform', text: 'Everything in Core.' },
        { href: '/security', title: 'Security', text: 'How patient data is handled.' },
        { href: '/switching', title: 'Switching', text: 'We move your data, free.' },
      ]}
      closing={{ title: 'See your group in one view.', text: 'Book a demo and we will set it up with your branches.' }}
    />
  );
}
