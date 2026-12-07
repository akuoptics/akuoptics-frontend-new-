import { Icon } from '@/components/icon';
import { demoUrl, salesEmail } from '@/components/site';
import { Band, Button, CardGrid, Closing, PageShell, SectionHeading } from '@/components/ui';
import { pageInfo, pageMetadata } from '@/content/pages';

export const metadata = pageMetadata('/about');

export default function AboutPage() {
  return (
    <PageShell
      crumbs={pageInfo('/about').crumbs}
      title={
        <>
          Built for independents, by people who <span className="hl">work with them.</span>
        </>
      }
      lead={
        <p>
          Independents win on clinical care and on trust built over decades. Where they lose is the work around it: recalls, the phone, compliance,
          training. Aku exists to close that gap.
        </p>
      }
    >
      <Band alt>
        <div data-reveal>
          <SectionHeading
            title={
              <>
                Five <span className="hl">promises.</span>
              </>
            }
          />
        </div>
        <CardGrid
          items={[
            { icon: 'x', title: 'Charge you to leave', text: 'Or to get your own data out.' },
            { icon: 'x', title: 'Tie you into a minimum term', text: 'To make the numbers look better on our end.' },
            { icon: 'x', title: 'Sell your patients’ data', text: 'Not aggregated, not anonymised, not ever.' },
            { icon: 'x', title: 'Call a feature live when it is not', text: 'If it is on a roadmap, we say so.' },
            { icon: 'x', title: 'Pretend to be the cheapest', text: 'We are not.' },
          ]}
        />
      </Band>

      <Band>
        <div data-reveal className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <SectionHeading
            align="left"
            title={
              <>
                Built for <span className="hl">independents.</span>
              </>
            }
            lead={<p>Aku Optics is practice management software for independent opticians, with hearing care to follow.</p>}
          />
          <div className="night rounded-[24px] p-7 max-lg:text-center md:p-10">
            <p className="text-sm font-semibold text-[#9cc3ff]">Talk to us</p>
            <a href={`mailto:${salesEmail}`} className="mt-5 block break-words text-[clamp(24px,2.6vw,34px)] font-bold tracking-[-0.02em] hover:text-[#f0b866]">
              {salesEmail}
            </a>
            <p className="muted-night mt-3 leading-relaxed">Or book a demo and we will walk you through it on a call.</p>
            <Button href={demoUrl} className="mt-8">
              Book a demo <Icon className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </Band>

      <Closing />
    </PageShell>
  );
}
