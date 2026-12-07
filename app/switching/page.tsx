import { FaqSection } from '@/components/faq';
import { MigrationPanel } from '@/components/panels';
import { Band, CardGrid, Closing, PageShell, SectionHeading, Split } from '@/components/ui';
import { pageInfo, pageMetadata } from '@/content/pages';
import { switchSteps } from '@/content/snippets';

export const metadata = pageMetadata('/switching');

export default function SwitchingPage() {
  return (
    <PageShell
      crumbs={pageInfo('/switching').crumbs}
      title={
        <>
          We move your data. <span className="hl">Free.</span>
        </>
      }
      lead={<p>Changing system is the part everyone dreads. So we do it for you, and you check it before you go live.</p>}
      cta
    >
      <Band alt>
        <div data-reveal>
          <SectionHeading
            title={
              <>
                Three steps. <span className="hl">None of them yours to worry about.</span>
              </>
            }
          />
        </div>
        <CardGrid items={switchSteps} />
      </Band>

      <Band>
        <Split
          title={
            <>
              See it working <span className="hl">before you set anything up.</span>
            </>
          }
          lead="Your trial account starts loaded with a full sample practice: patients, clinics, takings and stock."
          items={['Under a minute to your first look', 'No card until you go live', 'NHS and GOS ready', 'UK hosted']}
          visual={<MigrationPanel />}
        />
      </Band>

      <FaqSection
        title="Switching questions."
        items={[
          { q: 'What does migration cost?', a: 'Nothing. We migrate you from your current system at no charge.' },
          { q: 'Can I try Aku before moving anything?', a: 'Yes. The 14 day trial runs on sample data, so you can explore without touching your own.' },
          { q: 'Who do I talk to during the move?', a: 'Our team, in your own WhatsApp channel.' },
          { q: 'What if I want to leave later?', a: 'There is no contract, and you can export your patient data any day.' },
        ]}
      />

      <div className="pt-20 md:pt-28">
        <Closing />
      </div>
    </PageShell>
  );
}
