/** The round chevron that opens a fold or a question: soft tint when shut, blue and flipped up when open. */
export const chevronClass = (open: boolean) =>
  `flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
    open ? 'rotate-180 bg-accent text-white dark:text-navy' : 'bg-chip text-ink'
  }`;
