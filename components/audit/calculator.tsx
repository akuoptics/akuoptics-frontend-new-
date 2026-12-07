'use client';

import { useEffect, useRef, useState } from 'react';

/* Same fields, defaults, ranges and maths as the live audit at akuoptics.co.uk/audit. */
type FieldId = 'patientsOnFile' | 'monthsSinceLastExam' | 'averageSpend';

const fields: { id: FieldId; label: string; hint: string; prefix?: string; suffix?: string; min: number; max: number; step: number }[] = [
  { id: 'patientsOnFile', label: 'Patients on file', hint: 'Everyone in your patient records, active or not.', min: 250, max: 25000, step: 50 },
  { id: 'monthsSinceLastExam', label: 'Average time since last sight test', hint: 'Across the whole file. A rough number is fine.', suffix: 'months', min: 12, max: 48, step: 1 },
  { id: 'averageSpend', label: 'Average spend per patient', hint: 'Sight test plus dispense, on an average visit.', prefix: '£', min: 40, max: 400, step: 5 },
];
const defaults: Record<FieldId, number> = { patientsOnFile: 4000, monthsSinceLastExam: 23, averageSpend: 150 };

const OVERDUE_AFTER = 12; // months
const RECOVERY_LOW = 0.28;
const RECOVERY_HIGH = 0.35;

const money = new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP', maximumFractionDigits: 0 });
const count = new Intl.NumberFormat('en-GB');

/** Round to a sensible precision: nearest £1,000 above £10k, £100 above £1k, else £10. */
const roundMoney = (v: number) => (v >= 1e4 ? 1e3 * Math.round(v / 1e3) : v >= 1e3 ? 100 * Math.round(v / 100) : 10 * Math.round(v / 10));

function estimate(v: Record<FieldId, number>) {
  const overdueShare = Math.min(Math.max((v.monthsSinceLastExam - OVERDUE_AFTER) / 24, 0.05), 0.75);
  const overduePatients = Math.round(v.patientsOnFile * overdueShare);
  const value = overduePatients * v.averageSpend;
  return { overdueShare, overduePatients, low: roundMoney(RECOVERY_LOW * value), high: roundMoney(RECOVERY_HIGH * value) };
}

/** Eases a number towards its new value, as the live site does. */
function useTween(target: number, ms = 650) {
  const [value, setValue] = useState(target);
  const from = useRef(target);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      from.current = target;
      setValue(target);
      return;
    }
    const start = from.current;
    const t0 = performance.now();
    let raf = 0;
    const step = (now: number) => {
      const p = Math.min((now - t0) / ms, 1);
      const v = Math.round(start + (target - start) * (1 - Math.pow(1 - p, 3)));
      from.current = v;
      setValue(v);
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [target, ms]);
  return value;
}

function Field({ field, value, onChange }: { field: (typeof fields)[number]; value: number; onChange: (v: number) => void }) {
  const pct = ((Math.min(Math.max(value, field.min), field.max) - field.min) / (field.max - field.min)) * 100;
  return (
    <div className="card p-6 md:p-7">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <label htmlFor={field.id} className="block text-[17px] font-semibold">
            {field.label}
          </label>
          <p className="mt-1 text-sm text-muted">{field.hint}</p>
        </div>
        <div className="flex items-center gap-2 rounded-xl border border-line-strong bg-surface-muted px-3 focus-within:border-accent focus-within:ring-2 focus-within:ring-accent/25">
          {field.prefix && <span className="font-medium text-muted">{field.prefix}</span>}
          <input
            id={field.id}
            type="number"
            inputMode="numeric"
            min={field.min}
            max={field.max}
            step={field.step}
            value={value}
            onChange={e => onChange(Number.isFinite(e.target.valueAsNumber) ? e.target.valueAsNumber : 0)}
            className="h-11 w-24 bg-transparent text-right text-lg font-semibold tabular focus:outline-none"
          />
          {field.suffix && <span className="text-sm font-medium text-muted">{field.suffix}</span>}
        </div>
      </div>
      <input
        aria-label={`${field.label} slider`}
        type="range"
        min={field.min}
        max={field.max}
        step={field.step}
        value={value}
        onChange={e => onChange(Number(e.target.value))}
        className="range mt-6 w-full"
        style={{ '--p': `${pct}%` } as React.CSSProperties}
      />
      <div className="tabular mt-2 flex justify-between text-xs text-subtle">
        <span>
          {field.prefix}
          {count.format(field.min)}
        </span>
        <span>
          {field.prefix}
          {count.format(field.max)}
        </span>
      </div>
    </div>
  );
}

export function Calculator() {
  const [values, setValues] = useState(defaults);
  const result = estimate(values);
  const overdue = useTween(result.overduePatients);
  const low = useTween(result.low);
  const high = useTween(result.high);

  return (
    <div className="mt-10 grid gap-6 text-left md:mt-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,27rem)] lg:gap-12">
      <div className="space-y-3 md:space-y-5">
        {fields.map(f => (
          <Field key={f.id} field={f} value={values[f.id]} onChange={v => setValues(s => ({ ...s, [f.id]: v }))} />
        ))}
      </div>

      <div className="lg:sticky lg:top-8 lg:self-start">
        <div className="night rounded-[24px] shadow-[0_40px_80px_-30px_rgba(6,29,62,0.6)]">
          <div aria-hidden="true" className="absolute -right-20 -top-20 -z-10 h-72 w-72 rounded-full bg-[radial-gradient(closest-side,rgba(31,99,224,0.55),transparent)]" />
          <div aria-hidden="true" className="absolute -bottom-24 -left-16 -z-10 h-72 w-72 rounded-full bg-[radial-gradient(closest-side,rgba(223,154,62,0.3),transparent)]" />
          <div className="p-7 md:p-8">
            <p aria-live="polite" className="text-[24px] font-bold leading-snug tracking-[-0.01em]">
              Around <span className="tabular text-[#8fc0ff]">{count.format(overdue)}</span> of your patients are overdue. That is{' '}
              <span className="tabular whitespace-nowrap bg-gradient-to-r from-[#f6cd84] to-[#df9a3e] bg-clip-text text-[32px] font-bold text-transparent">
                {money.format(low)}
              </span>{' '}
              to{' '}
              <span className="tabular whitespace-nowrap bg-gradient-to-r from-[#f6cd84] to-[#df9a3e] bg-clip-text text-[32px] font-bold text-transparent">
                {money.format(high)}
              </span>{' '}
              of recallable revenue sitting in your file.
            </p>
            {/* share of the file that is overdue */}
            <div aria-hidden="true" className="mt-7 h-2 overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#6fa8ff] to-[#df9a3e] transition-[width] duration-500"
                style={{ width: `${Math.round(result.overdueShare * 100)}%` }}
              />
            </div>
            <dl className="mt-6 space-y-3 border-t border-white/10 pt-6 text-sm">
              {[
                ['Overdue after', `${OVERDUE_AFTER} months`],
                ['Share of file overdue', `${Math.round(result.overdueShare * 100)}%`],
                ['Recovery rate applied', `${Math.round(RECOVERY_LOW * 100)}–${Math.round(RECOVERY_HIGH * 100)}%`],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between gap-4">
                  <dt className="muted-night">{k}</dt>
                  <dd className="font-semibold tabular">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="flex items-center justify-between gap-4 border-t border-white/10 bg-white/[0.03] px-7 py-4 md:px-8">
            <span className="text-sm font-bold">Aku Optics</span>
            <span className="text-xs font-medium text-[#8fa3c0]">akuoptics.co.uk/audit</span>
          </div>
        </div>
        <p className="mt-5 text-sm leading-relaxed text-muted">
          An estimate from your three numbers, not a promise. The real audit reads your actual export and comes back within two working days.
        </p>
      </div>
    </div>
  );
}
