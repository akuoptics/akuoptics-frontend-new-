import { DiaryHeroShot, DiaryShot } from '@/components/diary-shot';
import { FeaturePage } from '@/components/feature-page';
import { DashPanel, StatusPanel } from '@/components/panels';
import { pageInfo, pageMetadata } from '@/content/pages';

export const metadata = pageMetadata('/features/diary');

export default function DiaryPage() {
  return (
    <FeaturePage
      crumbs={pageInfo('/features/diary').crumbs}
      title={
        <>
          The optician&apos;s diary that <span className="hl">shows the whole week.</span>
        </>
      }
      lead="Every appointment, every practitioner, colour-coded from booked to completed."
      intro={<DiaryHeroShot />}
      blocks={[
        {
          title: (
            <>
              Day, week <span className="hl">and month.</span>
            </>
          ),
          lead: 'Switch view without losing your place, and filter by practitioner.',
          items: ['Rota and clinics for every practitioner', 'Today’s list, ready for the morning', 'Drag an appointment to move it'],
          visual: <StatusPanel />,
        },
        {
          title: (
            <>
              Know who <span className="hl">is waiting.</span>
            </>
          ),
          lead: 'Front of house sees the practice as it is right now.',
          items: ['A live queue of who has arrived', 'Test ready, so the optometrist knows who is next', 'No-shows listed, with who has been contacted'],
          visual: <DashPanel />,
        },
        {
          title: (
            <>
              It watches <span className="hl">the next 48 hours.</span>
            </>
          ),
          lead: 'Aku flags the gaps and the appointments at risk, and your team decides what to do.',
          items: ['Diary gaps flagged before the day arrives', 'Likely no-shows raised early', 'Every suggestion waits for your approval'],
          visual: <DiaryShot />,
        },
      ]}
      faqTitle="Diary questions."
      faqs={[
        { q: 'Can I see every practitioner at once?', a: 'Yes. View everyone together or filter to one practitioner.' },
        { q: 'Can I move an appointment?', a: 'Yes. Drag it to another day or time.' },
        { q: 'Does it send appointment reminders?', a: 'Yes. Reminders go by WhatsApp, text and email.' },
      ]}
      related={[
        { href: '/recalls', title: 'Recalls', text: 'Overdue patients chased every day.' },
        { href: '/features/clinical-records', title: 'Clinical records', text: 'From the diary straight into the record.' },
        { href: '/ai', title: 'AI', text: 'What Aku does on its own, and what it leaves to you.' },
      ]}
    />
  );
}
