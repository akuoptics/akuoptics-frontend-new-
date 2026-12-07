import { FaqSection } from '@/components/faq';
import { Fold } from '@/components/fold';
import { Hero } from '@/components/hero';
import { Stats } from '@/components/home/stats';
import { Icon } from '@/components/icon';
import { CallPanel, DashPanel, SeqPanel } from '@/components/panels';
import { CorePriceCard } from '@/components/price-card';
import type { IconName } from '@/components/site';
import { Ticker } from '@/components/ticker';
import { ArrowLink, Band, CardGrid, Closing, Eyebrow, SectionHeading, Split, Stage, Ticks, VsRows, lead } from '@/components/ui';
import { pageMetadata } from '@/content/pages';
import { switchSteps } from '@/content/snippets';
import { JsonLd, organizationLd, softwareLd, websiteLd } from '@/components/structured-data';

export const metadata = pageMetadata('/');

const teamCards: { tag: string; icon: IconName; quote: string; dark?: boolean; cols: { h: string; items: string[] }[] }[] = [
  {
    tag: 'For your practice team',
    icon: 'users',
    quote: '“Will it make the day easier?”',
    cols: [
      { h: 'Front of house', items: ['Diary and live queue', 'Reminders by WhatsApp, text and email', 'Till and receipts', 'Ready for collection list'] },
      { h: 'Consulting room and dispensing', items: ['Eye examination and contact lens records', 'The full patient file in one place', 'Dispense from the prescription', 'Lab and contact lens orders'] },
    ],
  },
  {
    tag: 'For owners and practice managers',
    icon: 'chart',
    quote: '“Will it bring patients back?”',
    dark: true,
    cols: [
      { h: 'See the practice', items: ['Takings and what is outstanding, today', 'Recalls due and overdue', 'Every branch from head office', 'An audit log of who did what'] },
      { h: 'Grow it', items: ['Recalls worked every day', 'Adverts run for you', 'Compliance tracked', 'Staff training in the system'] },
    ],
  },
];

const aiCards: { tag: string; icon: IconName; title: string; text: string }[] = [
  { tag: 'AI Front Desk', icon: 'phone', title: 'The phone gets answered.', text: 'Aku picks up, takes a message and puts callers through to your team.' },
  { tag: 'AI Notes', icon: 'file', title: 'The record gets drafted.', text: 'With the patient’s consent, Aku drafts the notes. The optometrist checks them and signs them off.' },
  { tag: 'Recalls', icon: 'refresh', title: 'The list gets worked.', text: 'Every overdue patient, every day, on the channel they answer.' },
];

export default function Home() {
  return (
    <>
      <JsonLd data={[organizationLd, websiteLd, softwareLd]} />
      <Hero />
      <main id="main">
        <Ticker />
        <Stats
          items={[
            { value: '4', label: 'ways to reach a patient: WhatsApp, text, email and letter', icon: 'message' },
            { value: '£0', label: 'to move your patients and records across', icon: 'database' },
            { value: '14 days', label: 'to try it on demo data before you pay', icon: 'calendar' },
            { value: 'Zero', label: 'contracts. Pay monthly, leave when you like', icon: 'spark' },
          ]}
        />

        <Band>
          <div data-reveal>
            <SectionHeading
              eyebrow="Why Aku"
              title={
                <>
                  A patient file does not <span className="hl">fill a diary.</span>
                </>
              }
              lead={<p>Most practice systems are systems of record. They store what happened, then wait for your team to act on it.</p>}
            />
          </div>
          <VsRows
            rows={[
              { label: 'Recalls', them: 'Holds the due date. Someone still has to run the list.', aku: lead('Works the list every day.', 'WhatsApp, text, email, then a letter in the post.') },
              { label: 'The phone', them: 'Not its job. Front of house picks up, or the call is missed.', aku: lead('Answers every call that reaches it.', 'Takes a message or puts the caller through.') },
              { label: 'The diary', them: 'Shows you the gaps once you go looking.', aku: lead('Looks 48 hours ahead.', 'Flags gaps and likely no-shows for you to act on.') },
              { label: 'Compliance and training', them: 'Kept somewhere else: a folder, a spreadsheet, someone’s memory.', aku: lead('Tracked in the same system.', 'What is due, what is done and who owns it.') },
              { label: 'New patients', them: 'Left to you, or to an agency that cannot see your diary.', aku: lead('Runs your adverts for you.', 'You see which ones booked patients.') },
            ]}
          />
        </Band>

        <Band alt>
          <Split
            eyebrow="The platform"
            title={
              <>
                One record. From sight test to <span className="hl">collection.</span>
              </>
            }
            lead="Book it, test it, dispense it, take the money. Nothing gets typed twice."
            items={[
              lead('Diary.', 'Day, week and month, with a live queue of who is waiting.'),
              lead('Clinical records.', 'Eye examination and contact lens records on the patient file.'),
              lead('Dispensing and till.', 'From the prescription to the collection.'),
              lead('Stock and finance.', 'Low stock flagged, takings and what is owed in one place.'),
            ]}
            link={['See the platform', '/platform']}
            visual={<DashPanel />}
          />
        </Band>

        <Band>
          <Split
            flip
            eyebrow="Recalls"
            title={
              <>
                Your recalls, <span className="hl">worked every day.</span>
              </>
            }
            lead="Set the sequence once. Aku contacts each overdue patient on the steps you chose. Booking an appointment ends it."
            items={[
              lead('Your sequence, your wording.', 'Each recall category has its own steps.'),
              lead('Inside your hours.', 'You set when messages go out and how many a day.'),
              lead('Messages at cost.', 'WhatsApp about 0.6p, text about 4p. No markup.'),
            ]}
            link={['How recalls work', '/recalls']}
            visual={<SeqPanel />}
          />
        </Band>

        <Band alt>
          <div data-reveal>
            <SectionHeading
              eyebrow="The whole practice"
              title={
                <>
                  Front of house to <span className="hl">head office.</span>
                </>
              }
            />
          </div>
          <div data-reveal className="mt-10 grid gap-4 md:mt-14 md:gap-5 lg:grid-cols-2">
            {teamCards.map(card => (
              <div
                key={card.tag}
                data-reveal-item
                className={`rounded-[20px] p-6 max-md:text-center md:rounded-[24px] md:p-10 ${
                  card.dark ? 'night shadow-[0_30px_60px_-30px_rgba(6,29,62,0.6)]' : 'card'
                }`}
              >
                <div className="flex items-center gap-3 max-md:flex-col max-md:gap-2.5">
                  <span className={`icon-tile !h-10 !w-10 ${card.dark ? '!bg-white/10 !text-[#9cc3ff]' : ''}`}>
                    <Icon name={card.icon} className="h-5 w-5" />
                  </span>
                  <p className={`text-sm font-semibold ${card.dark ? 'text-[#b7c6dc]' : 'text-subtle'}`}>{card.tag}</p>
                </div>
                <p className="mt-4 text-[22px] font-bold leading-snug tracking-[-0.02em] md:mt-5 md:text-[28px]">{card.quote}</p>
                {/* phones: the lists fold away behind "What it covers" */}
                <Fold variant="pill" className="mt-5" label="what it covers" head={<span className="text-[15px] font-semibold md:hidden">What it covers</span>}>
                <div className={`grid gap-6 pt-5 sm:grid-cols-2 md:mt-8 md:border-t md:pt-8 ${card.dark ? 'border-white/10' : 'border-line'}`}>
                  {card.cols.map(col => (
                    <div key={col.h}>
                      <h3 className="font-semibold">{col.h}</h3>
                      <ul className={`mt-3 space-y-2.5 text-[15px] ${card.dark ? 'text-[#c9d6ea]' : 'text-muted'}`}>
                        {col.items.map(i => (
                          <li key={i} className="flex gap-2.5 max-md:justify-center">
                            <Icon name="check" className={`mt-1 h-4 w-4 shrink-0 ${card.dark ? 'text-[#8fc0ff]' : 'text-accent'}`} />
                            {i}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
                </Fold>
              </div>
            ))}
          </div>
        </Band>

        <Band>
          <div data-reveal className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-16">
            <div className="max-lg:mx-auto max-lg:max-w-2xl max-lg:text-center">
              <Eyebrow className="mb-5">AI that works the practice</Eyebrow>
              <h2 className="display-2">
                Aku listens, talks and <span className="hl">never tires.</span>
              </h2>
              <p className="lead mt-5 max-w-xl max-lg:mx-auto">Aku takes on the phone, the diary watching and the recalls. It never gives advice about eyes.</p>
              <ul className="mt-8 space-y-3">
                {aiCards.map(c => (
                  <li key={c.tag} data-reveal-item className="card flex gap-4 p-4 max-lg:flex-col max-lg:items-center max-lg:gap-2.5 max-lg:text-center md:p-5 lg:items-start">
                    <span className="icon-tile !h-10 !w-10 shrink-0">
                      <Icon name={c.icon} className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="label">{c.tag}</p>
                      <h3 className="mt-0.5 text-[17px] font-semibold tracking-[-0.01em]">{c.title}</h3>
                      <p className="mt-1 text-[15px] leading-relaxed text-muted max-md:hidden">{c.text}</p>
                    </div>
                  </li>
                ))}
              </ul>
              <ArrowLink href="/ai" className="mt-8">
                What the AI does, and what it will not
              </ArrowLink>
            </div>
            <Stage>
              <CallPanel />
            </Stage>
          </div>
        </Band>

        <Band alt>
          <div data-reveal>
            <SectionHeading
              eyebrow="Beyond the patient file"
              title={
                <>
                  Three jobs no practice system <span className="hl">has done for you.</span>
                </>
              }
            />
          </div>
          <CardGrid
            items={[
              { icon: 'shield', title: 'Compliance Tracker', text: 'What is due, what is done and who owns it. Ready when someone asks to see it.' },
              { icon: 'academy', title: 'Training', text: 'Staff training inside the system your team already has open. You see who has done what.' },
              { icon: 'chart', title: 'Growth Engine', text: 'We run your adverts and collect your reviews. You see which campaign put patients in the diary.' },
            ]}
          />
        </Band>

        <Band>
          <div data-reveal>
            <SectionHeading
              eyebrow="Switching"
              title={
                <>
                  We move your data. <span className="hl">Free.</span>
                </>
              }
              lead={<p>Changing system is the part everyone dreads. So we do it for you.</p>}
            />
          </div>
          <CardGrid items={switchSteps} />
          <div className="mt-10 text-center">
            <ArrowLink href="/switching">How switching works</ArrowLink>
          </div>
        </Band>

        <Band alt>
          <div data-reveal className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <div className="max-lg:mx-auto max-lg:max-w-2xl max-lg:text-center">
              <Eyebrow className="mb-5">Pricing</Eyebrow>
              <h2 className="display-2">
                One price. <span className="hl">No contract.</span>
              </h2>
              <p className="lead mt-5 max-w-lg max-lg:mx-auto">Everything a practice needs to run is in Core. Add the rest when you want it.</p>
              <Ticks className="mt-7 max-w-md max-lg:mx-auto max-lg:justify-center" items={['No setup fee', 'No module fees', 'Free migration', 'Leave when you like']} />
              <ArrowLink href="/pricing" className="mt-8">
                See everything in Core
              </ArrowLink>
            </div>
            <CorePriceCard items={['Diary and recalls', 'Patient and clinical records', 'Dispensing and till', 'Stock and finance', 'Free migration', 'Messages at cost, no markup']} />
          </div>
        </Band>

        <FaqSection
          alt={false}
          title="Before you switch."
          items={[
            { q: 'Can you move my data from my current system?', a: 'Yes. We migrate you from your current system at no charge, and you check it before you go live.' },
            { q: 'Am I tied into a contract?', a: 'No. You pay monthly and can leave when you like. Your patient data is yours, and you can export it any day.' },
            { q: 'What does it cost?', a: '£249 a month for Core. Messages are charged at what they cost us to send, with no markup. Add-ons are priced separately.' },
            {
              q: 'Does the AI make clinical decisions?',
              a: 'No. On the phone it takes messages and puts callers through, and it never gives advice about eyes. Your optometrist approves what goes on the record.',
            },
            { q: 'Is our patient data safe?', a: 'Aku Optics is registered with the ICO. Staff see only what their role allows, and every change is written to an audit log.' },
          ]}
        />

        <Closing />
      </main>
    </>
  );
}
