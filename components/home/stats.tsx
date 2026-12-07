import { CountUp } from '../count-up';
import { Icon } from '../icon';
import type { IconName } from '../site';

/**
 * Big figures as a row of cards; numbers count up as they scroll in.
 * Phones: a tidy 2 by 2 grid of the same cards.
 */
export function Stats({ items }: { items: { value: string; label: string; icon?: IconName }[] }) {
  const cols = items.length === 4 ? 'grid-cols-2 lg:grid-cols-4' : 'grid-cols-1 sm:grid-cols-3';
  return (
    <section aria-label="Aku in numbers" className="relative pt-12 md:pt-20">
      <div data-reveal className={`mx-auto grid max-w-[1240px] gap-3 px-5 sm:px-6 md:gap-5 md:px-12 ${cols}`}>
        {items.map(s => (
          <div key={s.value} data-reveal-item className="card p-5 max-md:text-center md:p-7">
            {s.icon && (
              <span className="icon-tile !h-9 !w-9 !rounded-[9px] md:!h-11 md:!w-11 md:!rounded-[11px]">
                <Icon name={s.icon} className="h-[18px] w-[18px] md:h-[22px] md:w-[22px]" />
              </span>
            )}
            <p className="mt-4 text-[30px] font-bold leading-none tracking-[-0.03em] md:mt-6 md:text-[clamp(38px,3.6vw,52px)]">
              <CountUp value={s.value} />
            </p>
            <p className="mt-2 text-[13px] leading-snug text-muted md:mt-3 md:text-[15px] md:leading-relaxed">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
