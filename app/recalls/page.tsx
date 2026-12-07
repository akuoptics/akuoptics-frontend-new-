import { FaqSection } from '@/components/faq';
import { SeqPanel } from '@/components/panels';
import { Band, CardGrid, Closing, PageShell, Screen, SectionHeading, Split, lead } from '@/components/ui';
import { pageInfo, pageMetadata } from '@/content/pages';
import { messageCosts } from '@/content/snippets';

export const metadata = pageMetadata('/recalls');

export default function RecallsPage() {
  return (
    <PageShell
      crumbs={pageInfo('/recalls').crumbs}
      title={
        <>
          Your recalls, <span className="hl">worked every day.</span>
        </>
      }
      lead={<p>Set the sequence once. Aku contacts each overdue patient on the steps you chose, inside the hours you chose. Booking an appointment ends it.</p>}
      cta
    >
      <Band alt>
        <Split
          flip
          title={
            <>
              Four channels. <span className="hl">One patient at a time.</span>
            </>
          }
          lead="A message first. If nobody answers, the next step goes out, ending with a letter in the post."
          items={[
            lead('You set the steps.', 'Each recall category has its own sequence and intervals.'),
            lead('Aku sends them.', 'Reminders go out on their own, on the day each one is due.'),
            lead('Booking ends it.', 'The moment the patient books, the chasing stops.'),
          ]}
          visual={<SeqPanel />}
        />
      </Band>

      <Band>
        <Split
          title={
            <>
              You set <span className="hl">the rules.</span>
            </>
          }
          lead="Aku works to your limits, in your order."
          items={[
            lead('Daily limit.', 'How many new patients are started each day.'),
            lead('Sending hours.', 'Nothing goes out before you open or late at night.'),
            lead('Urgent first.', 'Urgent eye care follow-ups always start before routine recalls.'),
            lead('Test it.', 'Send yourself a reminder to see what the patient sees.'),
          ]}
          visual={
            <Screen
              className="hidden md:block"
              src="/aku/reminders.jpg"
              width={1280}
              height={700}
              alt="The reminder settings in Aku Optics: daily limit, sending hours, start order and category ranking"
              caption="Reminder settings in the Aku demo practice."
            />
          }
        />
      </Band>

      <Band alt>
        <div data-reveal>
          <SectionHeading
            title={
              <>
                Messages at cost. <span className="hl">No markup.</span>
              </>
            }
          />
        </div>
        <CardGrid cols={4} layout="list" items={[...messageCosts, { icon: 'file', title: 'Letter', text: 'Posted when the messages go unanswered.' }]} />
      </Band>

      <FaqSection
        alt={false}
        title="Recall questions."
        items={[
          {
            q: 'Which recalls can it work?',
            a: 'Eye examinations, contact lenses, spectacles and schemes. Categories such as annual sight test, two year sight test, contact lens aftercare and diabetic review each have their own steps.',
          },
          { q: 'Will patients get messages at odd hours?', a: 'No. You set the sending hours and messages only go out inside them.' },
          { q: 'What happens when a patient books?', a: 'The sequence ends. They get nothing further for that recall.' },
          { q: 'What about patients who lapsed long ago?', a: 'Patients more than 24 months overdue are listed separately, with their own win-back list.' },
        ]}
      />

      <Closing title="Stop running the recall list by hand." text="See your overdue patients worked in a demo practice, free for 14 days." />
    </PageShell>
  );
}
