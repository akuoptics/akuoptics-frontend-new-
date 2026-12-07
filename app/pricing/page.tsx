import { FaqSection } from '@/components/faq';
import { Icon } from '@/components/icon';
import { CorePriceCard } from '@/components/price-card';
import { demoUrl, trialUrl } from '@/components/site';
import { Band, Button, CardGrid, Closing, PageShell, SectionHeading, Ticks } from '@/components/ui';
import { pageInfo, pageMetadata } from '@/content/pages';
import { JsonLd, softwareLd } from '@/components/structured-data';
import { messageCosts } from '@/content/snippets';

export const metadata = pageMetadata('/pricing');

const inCore = [
  ['Diary and live queue', 'Patient book', 'Clinical records', 'Dispensing and collections', 'Till', 'Stock'],
  ['Finance', 'Analytics', 'Recalls and reminders', 'Text, email, WhatsApp and letters', 'Staff, clinics and head office', 'Audit log'],
];

const addOns: { name: string; note?: string; price: string; priceNote?: string }[] = [
  { name: 'AI Front Desk', note: '600 minutes included, then 40p a minute', price: '£149 a month' },
  { name: 'AI Notes', price: '£49 a month' },
  { name: 'Growth Engine', note: 'Adverts run for you', price: '£99 a month', priceNote: 'plus 15% of ad spend' },
  { name: 'Training', price: '£35 a month' },
  { name: 'Hearing care', note: 'Coming soon', price: '£99 a month' },
];

export default function PricingPage() {
  return (
    <PageShell
      crumbs={pageInfo('/pricing').crumbs}
      title={
        <>
          One price. <span className="hl">No contract.</span>
        </>
      }
      lead={<p>Core runs the whole practice. Add the rest when you want it.</p>}
    >
      <JsonLd data={softwareLd} />
      <Band className="!pt-0 md:!pt-4">
        <div data-reveal className="grid items-stretch gap-4 md:gap-6 lg:grid-cols-2">
          <CorePriceCard
            items={['14 days free on demo data', 'No card until you go live', 'Free migration from your current system', 'Leave when you like, and take your data']}
            actions={
              <>
                <Button href={trialUrl}>
                  Start free trial <Icon className="h-4 w-4" />
                </Button>
                <Button href={demoUrl} variant="ghost">
                  Book a demo
                </Button>
              </>
            }
          />
          {/* same frame as the price card, so the pair reads as one balanced set */}
          <div className="flex flex-col overflow-hidden rounded-[24px] bg-surface shadow-[0_30px_70px_-34px_rgba(6,29,62,0.4)]">
            <div className="flex min-h-[60px] items-center justify-between gap-4 border-b border-line bg-surface-muted px-6 py-3 md:px-9">
              <p className="font-semibold">Included in Core</p>
              <span className="rounded-full bg-accent-soft px-3 py-1 text-xs font-semibold text-accent">No module fees</span>
            </div>
            <div className="flex flex-1 flex-col p-6 max-md:text-center md:p-9">
              <h2 className="text-balance text-[28px] font-bold leading-[1.1] tracking-[-0.025em] md:text-[36px]">
                Everything a practice <span className="hl">runs on.</span>
              </h2>
              <ul className="mt-6 flex flex-wrap justify-center gap-2 md:mt-7 md:grid md:grid-cols-2 md:gap-x-6 md:gap-y-3.5">
                {inCore.flat().map(item => (
                  <li key={item} className="flex items-start gap-2.5 text-[14px] font-medium leading-snug max-md:rounded-full max-md:bg-chip max-md:px-3 max-md:py-1.5 md:text-[16px]">
                    <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-accent max-md:hidden" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Band>

      <Band alt>
        <div data-reveal className="grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <SectionHeading
            align="left"
            title={
              <>
                Add when <span className="hl">you want them.</span>
              </>
            }
            lead={<p>Each one switches on inside the same system. No second login, no second supplier.</p>}
          />
          <ul className="overflow-hidden rounded-[20px] bg-surface shadow-[var(--card-shadow)]">
            {addOns.map((a, i) => (
              <li key={a.name} className={`flex items-center justify-between gap-4 px-5 py-4 max-md:flex-col max-md:gap-1 max-md:text-center md:gap-6 md:px-8 md:py-5 ${i ? 'border-t border-line' : ''}`}>
                <div>
                  <p className="text-[17px] font-semibold">{a.name}</p>
                  {a.note && <p className="mt-0.5 text-sm text-muted">{a.note}</p>}
                </div>
                <div className="md:text-right">
                  <p className="whitespace-nowrap font-semibold text-ink">{a.price}</p>
                  {a.priceNote && <p className="mt-0.5 text-sm text-muted">{a.priceNote}</p>}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </Band>

      <Band>
        <div data-reveal>
          <SectionHeading
            title={
              <>
                Charged at cost. <span className="hl">No markup.</span>
              </>
            }
            lead={<p>You pay what the message costs us to send, and nothing on top.</p>}
          />
        </div>
        <CardGrid layout="list" items={[...messageCosts]} />
        <Ticks className="mt-8 justify-center" items={['No setup fee', 'No booking fees', 'No module fees', 'No contract']} />
      </Band>

      <FaqSection
        title="Pricing questions."
        items={[
          { q: 'Is there a free trial?', a: 'Yes. 14 days in a demo practice loaded with sample data. No card is needed until you go live.' },
          { q: 'What happens to my data if I leave?', a: 'It is yours. You can export your patient data any day.' },
          { q: 'What does switching cost?', a: 'Nothing. We move you from your current system at no charge.' },
          { q: 'Are messages included?', a: 'Messages are charged at cost with no markup, so you only pay for what you send.' },
        ]}
      />

      <Closing />
    </PageShell>
  );
}
