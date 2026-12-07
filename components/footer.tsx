/* eslint-disable @next/next/no-img-element */
import Link from 'next/link';
import { Aurora } from './ui';
import { footerBlurb, footerColumns, legalLinks } from './site';

const linkCls = 'text-[15px] text-[#c4d1e4] transition-colors hover:text-[#f0b866]';

function FooterLink({ label, href }: { label: string; href: string }) {
  return href.startsWith('/') ? (
    <Link href={href} className={linkCls}>
      {label}
    </Link>
  ) : (
    <a href={href} className={linkCls} {...(href.includes('calendar.app') ? { target: '_blank', rel: 'noreferrer' } : {})}>
      {label}
    </a>
  );
}

export function Footer() {
  // the last two words glow blue, as the site's headings highlight their ending
  const words = footerBlurb.split(' ');
  const tail = words.splice(-2).join(' ');
  return (
    <footer className="night">
      <Aurora className="opacity-60" />
      <div className="mx-auto max-w-[1320px] px-6 pb-[calc(96px+env(safe-area-inset-bottom))] pt-20 md:px-12 md:pb-10 md:pt-24">
        <div className="grid gap-14 max-md:text-center lg:grid-cols-[1fr_1.5fr]">
          <div>
            <Link href="/" aria-label="Aku Optics home" className="inline-flex rounded-md focus-visible:ring-2 focus-visible:ring-[#DF9A3E]">
              <img src="/aku/aku-horizontal-reversed.svg" alt="Aku Optics" width={227} height={86} className="h-12 w-auto" />
            </Link>
            <p className="mt-8 max-w-md text-[24px] max-md:mx-auto font-bold leading-[1.25] tracking-[-0.02em] md:text-[28px]">
              {words.join(' ')} <span className="text-[#8fc0ff]">{tail}</span>
            </p>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
            {footerColumns.map(col => (
              <div key={col.title}>
                <h2 className="text-sm font-semibold text-white">{col.title}</h2>
                <ul className="mt-4 space-y-3">
                  {col.links.map(([label, href]) => (
                    <li key={label}>
                      <FooterLink label={label} href={href} />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-20 flex flex-col items-center gap-4 border-t border-white/10 pt-8 text-sm text-[#8fa3c0] md:flex-row md:justify-between">
          <p className="flex items-center gap-2">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#35a05a]" />© {new Date().getFullYear()} Aku Optics. Registered with the ICO.
          </p>
          <nav aria-label="Legal" className="flex gap-5">
            {legalLinks.map(([label, href]) => (
              <Link key={label} href={href} className="transition-colors hover:text-[#f0b866]">
                {label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
