'use client';

import { Children, useRef, useState, type ReactNode } from 'react';

/**
 * Phones: the children become a row of cards you swipe through, each one
 * snapping into place with the next one peeking in, and dots underneath.
 * From md up it is just a div with `className` (a grid), so desktop is unchanged.
 * Place it inside a page section: the row bleeds out to the screen edges on phones.
 */
export function Swipe({ children, className = '', label = 'Cards' }: { children: ReactNode; className?: string; label?: string }) {
  const row = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const count = Children.count(children);
  const step = () => {
    const el = row.current;
    const first = el?.firstElementChild as HTMLElement | null;
    return el && first ? first.offsetWidth + parseFloat(getComputedStyle(el).columnGap || '0') : 1;
  };
  return (
    <>
      <div
        ref={row}
        data-reveal
        onScroll={e => setActive(Math.min(count - 1, Math.round(e.currentTarget.scrollLeft / step())))}
        className={`max-md:-mx-5 max-md:flex max-md:snap-x max-md:snap-mandatory max-md:scroll-px-5 max-md:gap-3 max-md:overflow-x-auto max-md:px-5 max-md:pb-5 max-md:pt-1 max-md:[scrollbar-width:none] max-md:*:w-[84%] max-md:*:shrink-0 max-md:*:snap-start sm:max-md:-mx-6 sm:max-md:scroll-px-6 sm:max-md:px-6 sm:max-md:*:w-[60%] md:grid [&::-webkit-scrollbar]:hidden ${className}`}
      >
        {children}
      </div>
      {count > 1 && (
        <div role="group" aria-label={label} className="-mt-1 flex justify-center gap-1.5 md:hidden">
          {Array.from({ length: count }, (_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`Show card ${i + 1} of ${count}`}
              aria-current={i === active}
              onClick={() => row.current?.scrollTo({ left: i * step(), behavior: 'smooth' })}
              className="flex h-6 items-center"
            >
              <span className={`block h-1.5 rounded-full transition-all duration-300 ${i === active ? 'w-5 bg-accent' : 'w-1.5 bg-line-strong'}`} />
            </button>
          ))}
        </div>
      )}
    </>
  );
}
