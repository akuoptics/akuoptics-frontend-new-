import { DiaryHeroShot } from '@/components/diary-shot';
import { FaqSection } from '@/components/faq';
import { Band, CardGrid, Closing, LinkCards, PageShell, SectionHeading } from '@/components/ui';
import { pageInfo, pageMetadata } from '@/content/pages';
import { JsonLd, softwareLd } from '@/components/structured-data';

export const metadata = pageMetadata('/optical-practice-management-software');

export default function PillarPage() {
  return (
    <PageShell
      crumbs={pageInfo('/optical-practice-management-software').crumbs}
      title={
        <>
          Practice management software built for <span className="hl">independent opticians.</span>
        </>
      }
      lead={<p>Aku Optics runs the diary, clinical records, dispensing, till and stock for UK independent practices, and chases your recalls for you.</p>}
      cta
      intro={<DiaryHeroShot />}
    >
      <JsonLd data={softwareLd} />
      <Band alt>
        <div data-reveal>
          <SectionHeading
            title={
              <>
                One system for <span className="hl">the whole practice.</span>
              </>
            }
          />
        </div>
        <LinkCards
          items={[
            { href: '/features/diary', title: 'Diary', text: 'Day, week and month, with a live queue and every appointment colour-coded by status.' },
            { href: '/features/clinical-records', title: 'Clinical records', text: 'Pre-test, eye examination and contact lens records, signed off and locked.' },
            { href: '/features/dispensing-epos', title: 'Dispensing and EPOS', text: 'From the prescription to the collection, with the till built in.' },
            { href: '/recalls', title: 'Recalls', text: 'Worked every day by WhatsApp, text, email and letter.' },
            { href: '/ai', title: 'AI', text: 'Answers the phone and watches the diary 48 hours ahead.' },
            { href: '/for/independent-groups', title: 'Groups', text: 'Every practice in one view, from head office.' },
          ]}
        />
      </Band>

      <Band>
        <div data-reveal>
          <SectionHeading
            title={
              <>
                Six questions to ask <span className="hl">any supplier.</span>
              </>
            }
            lead={<p>Ask us these. Ask everyone else the same six.</p>}
          />
        </div>
        <CardGrid
          items={[
            { icon: 'download', title: 'Can I get my data out?', text: 'With Aku, yes. You can export your patient data any day.' },
            { icon: 'clock', title: 'Is there a minimum term?', text: 'With Aku, no. You pay monthly and leave when you like.' },
            { icon: 'layers', title: 'What does switching cost?', text: 'With Aku, nothing. We move your data for you.' },
            { icon: 'message', title: 'What do messages cost?', text: 'With Aku, what they cost us to send. No markup.' },
            { icon: 'refresh', title: 'Does it chase recalls?', text: 'Aku works the list every day. It does not just print it.' },
            { icon: 'users', title: 'Who answers when I need help?', text: 'Our team, in your own WhatsApp channel.' },
          ]}
        />
      </Band>

      <FaqSection
        title="Common questions."
        items={[
          { q: 'What is optical practice management software?', a: 'It is the system an optical practice uses to run its diary, patient and clinical records, dispensing, till, stock and recalls.' },
          { q: 'Who is Aku Optics for?', a: 'UK independent opticians, from a single practice to a group with a head office.' },
          { q: 'Do I need to install anything?', a: 'No. Aku runs in the browser.' },
          { q: 'What does it cost?', a: '£249 a month for Core, with no contract. Add-ons are priced separately.' },
          { q: 'Can you move my data from my current system?', a: 'Yes. We migrate you at no charge, and you check it before you go live.' },
        ]}
      />

      <div className="pt-20 md:pt-28">
        <Closing />
      </div>
    </PageShell>
  );
}
