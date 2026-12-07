'use client';

import { useId, useState, type ReactNode } from 'react';
import { chevronClass } from './chevron';
import { Icon } from './icon';

/**
 * Phones: shows `head` with a round chevron and folds `children` away until
 * it is tapped, so long sections read as a clean list. From md up the fold
 * vanishes: every wrapper here is `display: contents`, the button is hidden
 * and the content lays out exactly as if it were written without a Fold.
 * The folded text stays in the page (for search, and screen readers once opened).
 *
 * variant "pill": the head and chevron sit together in one soft pill button
 * ("See the details ⌄") instead of a full-width row.
 */
export function Fold({
  head,
  children,
  defaultOpen = false,
  className = '',
  label = 'details',
  variant = 'row',
}: {
  head: ReactNode;
  children: ReactNode;
  defaultOpen?: boolean;
  /** Extra classes for the wrapper on phones (it is `display: contents` from md up). */
  className?: string;
  /** What the button opens, for screen readers: "Show details". */
  label?: string;
  variant?: 'row' | 'pill';
}) {
  const [open, setOpen] = useState(defaultOpen);
  const id = useId();
  const toggle = () => setOpen(o => !o);
  const pill = variant === 'pill';
  return (
    <div className={`md:contents ${className}`}>
      <div
        onClick={toggle}
        className={`cursor-pointer items-center md:contents md:cursor-auto ${
          pill ? 'inline-flex gap-2 rounded-full bg-accent-soft py-1 pl-4 pr-1 text-accent' : 'flex gap-4'
        }`}
      >
        <div className={pill ? 'md:contents' : 'min-w-0 flex-1 md:contents'}>{head}</div>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={id}
          onClick={e => {
            e.stopPropagation();
            toggle();
          }}
          className={`${chevronClass(open)} focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent md:hidden ${pill && !open ? '!bg-surface' : ''}`}
        >
          <Icon name="chevron" className="h-4 w-4 [stroke-width:2.2]" />
          <span className="sr-only">
            {open ? 'Hide' : 'Show'} {label}
          </span>
        </button>
      </div>
      <div
        id={id}
        className={`grid transition-[grid-template-rows] duration-300 ease-out md:contents ${open ? 'grid-rows-[1fr]' : 'invisible grid-rows-[0fr] md:visible'}`}
      >
        <div className="min-h-0 overflow-hidden md:contents">{children}</div>
      </div>
    </div>
  );
}
