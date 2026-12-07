'use client';

import { useState, type FormEvent } from 'react';
import { Icon } from '../icon';
import { salesEmail } from '../site';

export const currentSystems = [
  'Optix',
  'Ocuco (Acuitas)',
  'Optinet (FLEX or NOVA)',
  'Optisoft',
  'i-Clarity',
  'Opticabase',
  'Blink OMS',
  'XEYEX',
  'Paper records',
  'Something else',
];

type Values = { practice: string; name: string; email: string; system: string };
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(v: Values) {
  const e: Partial<Record<keyof Values, string>> = {};
  if (!v.practice.trim()) e.practice = 'Enter the name of your practice.';
  if (!v.name.trim()) e.name = 'Enter your name.';
  if (!v.email.trim()) e.email = 'Enter your email address.';
  else if (!EMAIL.test(v.email)) e.email = 'That email address does not look right.';
  if (!v.system) e.system = 'Choose the system you run today.';
  return e;
}

export function LeadForm() {
  const [values, setValues] = useState<Values>({ practice: '', name: '', email: '', system: '' });
  const [errors, setErrors] = useState<Partial<Record<keyof Values, string>>>({});
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const set = (k: keyof Values, v: string) => setValues(s => ({ ...s, [k]: v }));

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const errs = validate(values);
    setErrors(errs);
    if (Object.keys(errs).length) return;
    setState('sending');
    try {
      const res = await fetch('/api/lead', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(values) });
      setState(res.ok ? 'sent' : 'error');
    } catch {
      setState('error');
    }
  };

  if (state === 'sent') {
    return (
      <div role="status" className="card flex flex-col items-start p-8 md:p-10">
        <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#35a05a] text-white shadow-[0_14px_30px_-8px_rgba(53,160,90,0.6)]">
          <Icon name="check" className="h-7 w-7" />
        </span>
        <p className="mt-6 text-2xl font-bold tracking-[-0.02em]">That is with us.</p>
        <p className="mt-3 leading-relaxed text-muted">
          We will send your audit within two working days. If we need your export first, we will reply with exactly what to send and how.
        </p>
      </div>
    );
  }

  const input = (k: keyof Values) =>
    `mt-2 h-13 w-full rounded-xl border bg-surface-muted px-4 text-[16px] text-ink transition-colors focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/25 ${
      errors[k] ? 'border-[#d4433a]' : 'border-line-strong'
    }`;
  const err = (k: keyof Values) =>
    errors[k] ? (
      <p id={`${k}-error`} className="mt-2 text-sm font-medium text-[#d4433a] dark:text-[#ff8a80]">
        {errors[k]}
      </p>
    ) : null;
  const aria = (k: keyof Values) => ({ 'aria-invalid': !!errors[k] || undefined, 'aria-describedby': errors[k] ? `${k}-error` : undefined });

  return (
    <form noValidate onSubmit={submit} className="card grid gap-6 p-7 sm:grid-cols-2 md:p-10">
      <div>
        <label htmlFor="practice" className="font-semibold">
          Practice name
        </label>
        <input id="practice" name="practice" autoComplete="organization" value={values.practice} onChange={e => set('practice', e.target.value)} className={input('practice')} {...aria('practice')} />
        {err('practice')}
      </div>
      <div>
        <label htmlFor="name" className="font-semibold">
          Your name
        </label>
        <input id="name" name="name" autoComplete="name" value={values.name} onChange={e => set('name', e.target.value)} className={input('name')} {...aria('name')} />
        {err('name')}
      </div>
      <div>
        <label htmlFor="email" className="font-semibold">
          Email
        </label>
        <input id="email" name="email" type="email" autoComplete="email" value={values.email} onChange={e => set('email', e.target.value)} className={input('email')} {...aria('email')} />
        {err('email')}
      </div>
      <div>
        <label htmlFor="system" className="font-semibold">
          What do you run today?
        </label>
        <select id="system" name="system" value={values.system} onChange={e => set('system', e.target.value)} className={input('system')} {...aria('system')}>
          <option value="">Choose one</option>
          {currentSystems.map(s => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
        {err('system')}
      </div>
      <div className="sm:col-span-2">
        <button type="submit" disabled={state === 'sending'} className="btn btn-gold w-full disabled:opacity-60 sm:w-auto">
          {state === 'sending' ? 'Sending…' : 'Send me the full audit'}
          {state !== 'sending' && <Icon className="h-4 w-4" />}
        </button>
        {state === 'error' && (
          <p role="alert" className="mt-4 text-sm font-medium text-[#d4433a] dark:text-[#ff8a80]">
            That did not send. Try again, or email us directly and we will pick it up.{' '}
            <a href={`mailto:${salesEmail}`} className="underline underline-offset-4">
              {salesEmail}
            </a>
          </p>
        )}
        <p className="mt-4 text-sm text-muted">No phone number, and we will not call you unless you ask us to.</p>
      </div>
    </form>
  );
}
