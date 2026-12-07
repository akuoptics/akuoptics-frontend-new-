import { DiaryShot } from '@/components/diary-shot';
import { FaqSection } from '@/components/faq';
import { CallPanel } from '@/components/panels';
import { Band, CardGrid, Closing, PageShell, Screen, SectionHeading, Split, lead } from '@/components/ui';
import { pageInfo, pageMetadata } from '@/content/pages';

export const metadata = pageMetadata('/ai');

const Preview = () => <span className="inline-flex rounded-full bg-[#df9a3e]/15 px-2.5 py-0.5 text-xs font-semibold text-gold-ink">Preview</span>;

export default function AiPage() {
  return (
    <PageShell
      crumbs={pageInfo('/ai').crumbs}
      title={
        <>
          Aku listens, talks and <span className="hl">never tires.</span>
        </>
      }
      lead={<p>AI inside the system your practice already runs on. It takes the dull work. It never gives advice about eyes.</p>}
      cta
    >
      <Band alt>
        <Split
          title={
            <>
              The phone <span className="hl">gets answered.</span>
            </>
          }
          lead="When front of house is with a patient, Aku picks up."
          items={['Takes a message and emails your team', 'Puts the caller through to a person', 'Tells callers when the call is recorded', 'Answers when you decide, through your call forwarding']}
          visual={
            <>
              <Screen
                className="hidden md:block"
                src="/aku/ai-phone.jpg"
                width={1300}
                height={860}
                alt="The AI phone settings in Aku Optics: phone number, transfer number, call recording and message alerts"
                caption="AI phone settings in the Aku demo practice."
              />
              <div className="md:hidden">
                <CallPanel />
              </div>
            </>
          }
        >
          <p className="mt-6 max-w-xl rounded-xl max-lg:mx-auto bg-surface p-4 shadow-[var(--card-shadow)] text-sm leading-relaxed text-muted">
            It does not book appointments, quote prices or opening hours, or give any advice about eyes. UK practices only for now.
          </p>
        </Split>
      </Band>

      <Band>
        <Split
          flip
          title={
            <>
              It looks <span className="hl">48 hours ahead.</span>
            </>
          }
          lead="Aku watches the diary so nobody has to scan it for gaps."
          items={[
            lead('Spots the gaps.', 'Empty slots are flagged before the day arrives.'),
            lead('Flags likely no-shows.', 'Unconfirmed appointments are raised early.'),
            lead('You approve every change.', 'Aku suggests. Your team decides.'),
          ]}
          visual={<DiaryShot />}
        />
      </Band>

      <Band alt>
        <div data-reveal>
          <SectionHeading
            title={
              <>
                Next <span className="hl">in line.</span>
              </>
            }
            lead={<p>These run on sample data in the app today, so you can see how they work. They go live in a later release.</p>}
          />
        </div>
        <CardGrid
          items={[
            { tag: <Preview />, title: 'AI Recall Assistant', text: 'Works out who to contact and when. Nothing sends without your approval.' },
            { tag: <Preview />, title: 'AI Automation', text: 'Repetitive jobs run as workflows. Anything critical waits for your sign-off.' },
            { tag: <Preview />, title: 'Aku Copilot', text: 'Ask a question about your practice and get the answer from your own figures.' },
          ]}
        />
      </Band>

      <FaqSection
        alt={false}
        title="AI questions."
        items={[
          { q: 'Does the AI make clinical decisions?', a: 'No. It never gives advice about eyes, and your optometrist approves what goes on the record.' },
          { q: 'Can it book appointments over the phone?', a: 'No. It takes a message or puts the caller through, and your team books the appointment.' },
          { q: 'Are calls recorded?', a: 'Callers are told when a call is recorded. You can switch recording off, and then no audio is kept.' },
          { q: 'Is it included in the price?', a: 'AI Front Desk is an add-on at £149 a month, with 600 minutes included.' },
        ]}
      />

      <Closing title="Hear it answer your phone." text="Book a demo and we will show you a call, start to finish." />
    </PageShell>
  );
}
