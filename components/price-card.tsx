import type { ReactNode } from 'react';
import { Icon } from './icon';
import { trialUrl } from './site';
import { Button, CheckList } from './ui';

/** Aku Core at £249 a month (home and pricing). */
export function CorePriceCard({ items, actions, className = '' }: { items: ReactNode[]; actions?: ReactNode; className?: string }) {
  return (
    <div className={`relative flex flex-col overflow-hidden rounded-[24px] bg-surface shadow-[0_30px_70px_-34px_rgba(6,29,62,0.4)] ${className}`}>
      <div className="flex min-h-[60px] items-center justify-between gap-4 border-b border-line bg-surface-muted px-6 py-3 md:px-9">
        <p className="flex items-center gap-2.5 font-semibold">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/aku/aku-icon-colour.svg" alt="" width={392} height={328} className="h-5 w-auto dark:hidden" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/aku/aku-icon-reversed.svg" alt="" width={392} height={328} className="hidden h-5 w-auto dark:block" />
          Aku Core
        </p>
        <span className="rounded-full bg-[#df9a3e]/15 px-3 py-1 text-xs font-semibold text-gold-ink">No contract</span>
      </div>
      <div className="flex flex-1 flex-col p-6 md:p-9">
        <p className="flex items-end gap-2 max-md:justify-center">
          <span className="text-[56px] font-bold leading-[0.95] tracking-[-0.04em] md:text-[72px]">£249</span>
          <span className="pb-1.5 text-[15px] font-medium text-muted md:pb-2.5">a month</span>
        </p>
        <CheckList items={items} className="mt-7 text-base" />
        <div className="mt-auto flex flex-col gap-3 pt-8 sm:flex-row">
          {actions ?? (
            <Button href={trialUrl}>
              Start free trial <Icon className="h-4 w-4" />
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
