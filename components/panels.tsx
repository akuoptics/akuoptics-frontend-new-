/* eslint-disable @next/next/no-img-element */
import type { ReactNode } from 'react';
import { Icon } from './icon';
import type { IconName } from './site';

/*
 * The prototype's illustrative app panels (dashboard, recall sequence, phone
 * call, diary statuses), redrawn as app cards in the hero's style. They are
 * images of the product, so each one is announced with a single label.
 */

function PanelShell({ label, children, className = '' }: { label: string; children: ReactNode; className?: string }) {
  return (
    <div className={`relative ${className}`}>
      <div role="img" aria-label={label} className="card relative overflow-hidden p-5 shadow-[0_24px_60px_-28px_rgba(6,29,62,0.35)] md:p-7">
        {children}
      </div>
    </div>
  );
}

const Mono = ({ children, className = '' }: { children: ReactNode; className?: string }) => (
  <span className={`font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-subtle ${className}`}>{children}</span>
);

/** Floating notification card, like the ones in the hero film. */
function Toast({ title, sub, tone, className = '' }: { title: string; sub: string; tone: string; className?: string }) {
  return (
    <div className={`absolute z-10 hidden items-center gap-3 rounded-2xl bg-surface px-4 py-3 shadow-[0_20px_44px_-16px_rgba(6,29,62,0.4)] sm:flex ${className}`}>
      <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ background: tone }} />
      <div>
        <p className="text-sm font-bold">{title}</p>
        <p className="text-xs text-muted">{sub}</p>
      </div>
    </div>
  );
}

/* ---------- dashboard ---------- */

export function DashPanel() {
  const tiles = [
    ['Takings today', '£4,180', '17 sales'],
    ['Outstanding', '£685', '4 awaiting payment'],
    ['Collections', '9', '6 in the lab'],
    ['Recalls due', '214', '38 overdue'],
  ];
  return (
    <div className="relative">
      <PanelShell label="Illustration of the Aku dashboard: takings, outstanding payments, collections and recalls due">
        <Mono>Tuesday 24 November</Mono>
        <p className="mt-1.5 text-2xl font-bold tracking-[-0.02em]">Good morning, Ruth</p>
        <p className="mt-1 text-sm text-muted">9 ready to collect · 38 recalls overdue</p>
        <div className="mt-6 grid grid-cols-2 gap-3">
          {tiles.map(([k, v, s], i) => (
            <div
              key={k}
              className={`rounded-xl p-4 ${i === 0 ? 'bg-navy text-white shadow-[0_14px_30px_-12px_rgba(6,29,62,0.6)] dark:bg-[#123266]' : 'bg-surface-muted'}`}
            >
              <span className={`font-mono text-[10px] font-semibold uppercase tracking-[0.14em] ${i === 0 ? 'text-[#f0b866]' : 'text-subtle'}`}>{k}</span>
              <p className="mt-2 text-[26px] font-bold leading-none tracking-[-0.03em]">{v}</p>
              <p className={`mt-1.5 text-xs ${i === 0 ? 'text-white/70' : 'text-muted'}`}>{s}</p>
            </div>
          ))}
        </div>
        <div className="mt-5 divide-y divide-line rounded-2xl bg-surface-muted">
          {[
            ['Olivia Robinson', 'Test ready · 10:40', '#e0a030'],
            ['Lily Hussain', 'Arrived · 11:02', '#35a05a'],
          ].map(([who, state, tone]) => (
            <div key={who} className="flex items-center justify-between gap-3 px-4 py-3 text-sm">
              <span className="flex items-center gap-3 font-bold">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-chip font-mono text-[10px] text-accent">
                  {who
                    .split(' ')
                    .map(w => w[0])
                    .join('')}
                </span>
                {who}
              </span>
              <span className="flex items-center gap-2 text-xs font-semibold text-muted">
                <span className="h-1.5 w-1.5 rounded-full" style={{ background: tone }} />
                {state}
              </span>
            </div>
          ))}
        </div>
      </PanelShell>
      <Toast title="Patient arrived" sub="Lily Hussain · 11:02" tone="#35a05a" className="-right-4 -top-5 md:-right-8" />
    </div>
  );
}

/* ---------- recall sequence ---------- */

const seq: { day: string; what: string; state: string; icon: IconName; tone: string }[] = [
  { day: 'Day 0', what: 'WhatsApp', state: 'Delivered · 2 Nov', icon: 'message', tone: '#35a05a' },
  { day: 'Day 5', what: 'Text', state: 'Delivered · 7 Nov', icon: 'phone', tone: '#3b6fd4' },
  { day: 'Day 10', what: 'Email', state: 'Opened · 12 Nov', icon: 'mail', tone: '#8b74e8' },
  { day: 'Day 16', what: 'Letter', state: 'Posted · 18 Nov', icon: 'file', tone: '#df9a3e' },
];

export function SeqPanel() {
  return (
    <PanelShell label="Illustration of a recall sequence: WhatsApp, text, email, then a letter, ending when the patient books">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <p className="text-xl font-bold tracking-[-0.015em]">Sandra Achebe</p>
        <Mono>Annual sight test · due 2 Nov</Mono>
      </div>
      <div className="relative mt-6 space-y-3">
        <span className="absolute bottom-5 left-[19px] top-5 w-px bg-gradient-to-b from-[#35a05a]/60 via-[#8b74e8]/50 to-[#df9a3e]/60" />
        <span className="pausable absolute bottom-5 left-[16px] top-5 w-[7px] motion-safe:animate-[rail_5s_cubic-bezier(.6,0,.4,1)_infinite]">
          <span className="block h-[7px] w-[7px] -translate-y-1/2 rounded-full bg-accent shadow-[0_0_12px_3px_rgba(31,99,224,0.6)]" />
        </span>
        {seq.map(s => (
          <div key={s.day} className="relative flex items-center gap-4">
            <span className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line bg-surface" style={{ color: s.tone }}>
              <Icon name={s.icon} className="h-[18px] w-[18px]" />
            </span>
            <div className="flex flex-1 flex-wrap items-center justify-between gap-x-4 gap-y-0.5 rounded-xl bg-surface-muted px-4 py-2.5">
              <span className="flex items-baseline gap-3">
                <span className="font-mono text-xs text-subtle">{s.day}</span>
                <span className="font-bold">{s.what}</span>
              </span>
              <span className="text-xs font-semibold text-muted">{s.state}</span>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-[#35a05a]/10 px-4 py-3 ring-1 ring-[#35a05a]/30">
        <span className="flex items-center gap-3 font-bold">
          <span className="rounded-full bg-[#23804a] px-2.5 py-1 text-xs font-bold text-white">Booked</span>
          Wed 25 Nov, 09:30
        </span>
        <Mono>Sequence ended</Mono>
      </div>
    </PanelShell>
  );
}

/* ---------- AI phone call ---------- */

const call: [who: 'Caller' | 'Aku', text: string][] = [
  ['Caller', 'Hello, I would like to book a sight test for my wife.'],
  ['Aku', 'I can put you through to the team now, or take a message so they call you back. Which would you prefer?'],
  ['Caller', 'A call back is fine. It is Harold Finchley.'],
  ['Aku', 'Thank you, Mr Finchley. I have passed that to the team.'],
];

export function CallPanel() {
  return (
    <PanelShell label="Illustration of a call answered by Aku: the caller asks to book, Aku takes a message and emails the team">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="flex items-center gap-3 text-lg font-bold">
          <span className="relative flex h-9 w-9 items-center justify-center rounded-full bg-accent-soft">
            <img src="/aku/aku-icon-colour.svg" alt="" width={392} height={328} className="h-5 w-auto dark:hidden" />
            <img src="/aku/aku-icon-reversed.svg" alt="" width={392} height={328} className="hidden h-5 w-auto dark:block" />
            <span aria-hidden="true" className="pausable absolute inset-0 rounded-full border-2 border-accent motion-safe:animate-[pulse-ring_2.2s_ease-out_infinite]" />
          </span>
          Incoming call · 12:42
        </p>
        <Mono>Front of house busy</Mono>
      </div>
      <div className="mt-6 space-y-3">
        {call.map(([who, text], i) => (
          <div key={i} className={`flex ${who === 'Aku' ? 'justify-end' : ''}`}>
            <div
              className={`max-w-[85%] rounded-2xl px-4 py-3 text-[15px] leading-snug ${
                who === 'Aku' ? 'rounded-br-md bg-accent text-white dark:text-navy' : 'rounded-bl-md bg-surface-muted'
              }`}
            >
              <span className={`mb-1 block font-mono text-[10px] font-semibold uppercase tracking-[0.14em] ${who === 'Aku' ? 'text-white dark:text-navy' : 'text-subtle'}`}>
                {who}
              </span>
              {text}
            </div>
          </div>
        ))}
      </div>
      <div className="mt-5 flex items-center justify-between gap-3 border-t border-line pt-4 text-sm">
        <span className="flex items-center gap-2 font-bold">
          <Icon name="check" className="h-4 w-4 text-[#35a05a]" /> Message taken
        </span>
        <Mono>Team emailed · 12:43</Mono>
      </div>
    </PanelShell>
  );
}

/* ---------- diary statuses ---------- */

const statuses: [what: string, when: string, tone: string][] = [
  ['Booked, then Confirmed', 'Before the day', '#3b6fd4'],
  ['Arrived, then Test ready', 'In the practice', '#e0a030'],
  ['Completed', 'Seen', '#35a05a'],
  ['No show, No show contacted', 'Followed up', '#d4433a'],
  ['Walk-in', 'Added on the day', '#8b74e8'],
];

export function StatusPanel() {
  return (
    <PanelShell label="The appointment statuses used in the Aku diary">
      <Mono>Statuses in the diary</Mono>
      <div className="mt-5 space-y-2.5">
        {statuses.map(([what, when, tone]) => (
          <div key={what} className="flex items-center justify-between gap-4 rounded-xl bg-surface-muted py-3 pl-3 pr-4">
            <span className="flex items-center gap-3 font-bold">
              <span className="h-8 w-1.5 rounded-full" style={{ background: tone }} />
              {what}
            </span>
            <span className="text-right text-xs font-semibold text-muted">{when}</span>
          </div>
        ))}
      </div>
    </PanelShell>
  );
}

/** "What comes across" card on the switching page. */
export function MigrationPanel() {
  return (
    <PanelShell label="What comes across when you switch: patients, records and recalls">
      <Mono>What comes across</Mono>
      <div className="mt-5 space-y-2.5">
        {[
          ['Patients', 'Names and contact details', 'users'],
          ['Records', 'Clinical history', 'file'],
          ['Recalls', 'Due dates and categories', 'refresh'],
        ].map(([what, detail, icon]) => (
          <div key={what} className="flex items-center gap-4 rounded-xl bg-surface-muted px-4 py-3">
            <span className="icon-tile !h-10 !w-10">
              <Icon name={icon as IconName} className="h-5 w-5" />
            </span>
            <span className="flex-1 font-bold">{what}</span>
            <span className="text-right text-sm text-muted">{detail}</span>
          </div>
        ))}
      </div>
      <p className="mt-5 text-sm text-muted">You check the data in Aku before your go-live day.</p>
    </PanelShell>
  );
}
