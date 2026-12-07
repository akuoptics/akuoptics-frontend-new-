import type { Metadata, Viewport } from 'next';
import { Footer } from '@/components/footer';
import { MobileDock } from '@/components/mobile-dock';
import { MotionProvider } from '@/components/motion';
import { RevealOnScroll } from '@/components/reveal-on-scroll';
import { hanken, plex } from './fonts';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://akuoptics.co.uk'),
  title: {
    default: 'AI Practice Management Software for Opticians | Aku Optics',
    template: '%s | Aku Optics',
  },
  description:
    'AI-native practice management for UK independent opticians: diary, clinical records, dispensing, till and recalls worked every day. £249 a month, no contract.',
  applicationName: 'Aku Optics',
  // Defaults for any page without its own (registered pages set these via pageMetadata).
  openGraph: { type: 'website', siteName: 'Aku Optics', locale: 'en_GB', images: [{ url: '/og', width: 1200, height: 630 }] },
  twitter: { card: 'summary_large_image', images: ['/og'] },
  icons: {
    icon: [
      { url: '/aku/aku-icon-colour.svg', type: 'image/svg+xml' },
      { url: '/favicon.png', sizes: '96x96', type: 'image/png' },
    ],
    apple: [{ url: '/icons/apple-touch-icon.png', sizes: '180x180' }],
  },
  formatDetection: { telephone: false, email: false, address: false },
};

/** Phone browser bar colour: light by default; theme-toggle.tsx swaps it for dark. */
export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#ffffff',
};

// Runs before first paint: the site is light unless the visitor picked dark with
// the toggle. The device's dark-mode setting is deliberately ignored. Choices
// saved before light became the default (under 'theme') are dropped, so
// everyone starts in light; new choices are kept under 'aku-theme'.
const themeScript = `try{localStorage.removeItem('theme');var t=localStorage.getItem('aku-theme')==='dark'?'dark':'light';document.documentElement.dataset.theme=t;if(t==='dark')addEventListener('DOMContentLoaded',function(){var m=document.querySelector('meta[name=theme-color]');if(m)m.content='#040f24'})}catch(e){document.documentElement.dataset.theme='light'}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" className={`${hanken.variable} ${plex.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <a
          href="#main"
          className="sr-only z-50 rounded-lg bg-navy px-4 py-3 font-bold text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
        <MotionProvider className="overflow-x-clip bg-page font-sans text-ink selection:bg-[#DF9A3E]/40">
          <RevealOnScroll />
          {children}
          <Footer />
          <MobileDock />
        </MotionProvider>
      </body>
    </html>
  );
}
