import { pageMetadata } from '@/content/pages';
import { Calculator } from '@/components/audit/calculator';
import { LeadForm } from '@/components/audit/lead-form';
import { Icon } from '@/components/icon';
import { demoUrl, type IconName } from '@/components/site';
import { CtaBand, PageShell, Screen, SectionHeading } from '@/components/ui';

export const metadata = pageMetadata('/audit');

const handling: { icon: IconName; title: string; text: string }[] = [
  {
    icon: 'shield',
    title: 'Anonymised first',
    text: 'We only need dates, intervals and values. Strip names, addresses and NHS numbers before you send — and if your system cannot, we will tell you how.',
  },
  {
    icon: 'server',
    title: 'Held in the UK',
    text: 'The export sits on UK infrastructure for as long as the audit takes, and nowhere else. It is never used to train anything.',
  },
  {
    icon: 'trash',
    title: 'Deleted afterwards',
    text: 'We delete the export once the audit is delivered, and confirm it in writing. Ask for it back at any point before that and it goes immediately.',
  },
];

export default function AuditPage() {
  return (
    <PageShell
      title={
        <>
          There is money asleep in your patient file. <span className="hl">Here is roughly how much.</span>
        </>
      }
      lead={<p>Three numbers you already know. No email, no form, no waiting — the estimate appears as you type.</p>}
      intro={<Calculator />}
    >
      {/* step two */}
      <section id="full-audit" className="relative px-3 py-2 md:px-6 md:py-3">
        <div className="panel mx-auto max-w-[1440px] py-16 md:py-24">
        <div className="mx-auto grid max-w-[1240px] items-center gap-12 px-5 sm:px-6 md:px-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
          <div data-reveal>
            <SectionHeading
              align="left"
              title={
                <>
                  Now <span className="hl">the real one.</span>
                </>
              }
              lead={
                <p>
                  Send us an anonymised export, or just leave your details and we will tell you what to send. We read your actual file and return the full
                  audit within two working days. It is free, and there is nothing to cancel afterwards.
                </p>
              }
            />
          </div>
          <div data-reveal>
            <LeadForm />
          </div>
        </div>
        </div>
      </section>

      {/* what we do with it */}
      <section className="mx-auto max-w-[1240px] px-5 py-16 sm:px-6 md:px-12 md:py-24">
        <div data-reveal>
          <SectionHeading
            title={
              <>
                Your export, handled <span className="hl">the way you would want it handled.</span>
              </>
            }
            lead={<p>You are moving patient data to a company you have just met. Here is exactly what happens to it.</p>}
          />
        </div>
        <ol data-reveal className="mt-10 grid gap-3 md:mt-14 md:grid-cols-3 md:gap-5">
          {handling.map((h, i) => (
            <li key={h.title} data-reveal-item className="card card-hover relative overflow-hidden p-6 max-md:text-center md:p-8">
              <span aria-hidden="true" className="absolute -right-3 -top-6 text-[110px] font-bold leading-none text-accent/[0.07]">
                {i + 1}
              </span>
              <span className="icon-tile">
                <Icon name={h.icon} className="h-6 w-6" />
              </span>
              <h3 className="mt-6 text-[19px] font-semibold tracking-[-0.01em]">{h.title}</h3>
              <p className="mt-3 leading-relaxed text-muted">{h.text}</p>
            </li>
          ))}
        </ol>
        <Screen
          className="mx-auto mt-20 max-w-[1120px] md:mt-28"
          src="/images/dashboard.webp"
          alt="The Aku dashboard, showing takings, outstanding payments, collections, recalls due, low stock, the live patient queue and today's appointments."
          caption="After you switch, the overdue number stops being a one-off audit and becomes something you watch."
        />
      </section>

      {/* what happens next */}
      <section className="px-3 md:px-6">
        <div data-reveal className="mx-auto max-w-[1240px] overflow-hidden rounded-[24px] bg-surface p-6 shadow-[var(--card-shadow)] md:p-16">
          <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16">
            <div className="max-lg:text-center">
              <h2 className="display-2">
                The number argues for itself. <span className="hl">Then the agent goes and gets it.</span>
              </h2>
            </div>
            <p className="lead max-lg:text-center lg:border-l-2 lg:border-gold lg:pl-8">
              The recall agent is switched on from day one, free for your first 90 days. If it does not book at least three times your monthly fee in exam
              revenue within ninety days, you do not pay until it does.
            </p>
          </div>
        </div>
      </section>

      <div className="pt-16 md:pt-24">
        <CtaBand
          title={
            <>
              Rather see it <span className="text-[#8fc0ff]">than read about it?</span>
            </>
          }
          text="Twenty minutes, your data if you want, no slides. Or run the estimate above and we will send the full audit without you having to speak to anyone."
          primary={{ label: 'Book a 20-minute walkthrough', href: demoUrl }}
          secondary={{ label: 'See the full offer', href: '/pricing' }}
        />
      </div>
    </PageShell>
  );
}
