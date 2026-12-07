import localFont from 'next/font/local';

/*
 * The brand typefaces, self-hosted from the Aku Optics brand pack (v3.0,
 * fonts/ in Aku-Optics-Brand-Pack). Both are SIL Open Font License 1.1: the
 * licence texts sit next to the files in app/fonts/.
 *
 * Hanken Grotesk: 400 body, 500 UI, 600 card titles, 700 headings, 800 display.
 * IBM Plex Mono: small labels, figures and times inside the product screens only.
 */
export const hanken = localFont({
  src: [
    { path: './fonts/hanken-grotesk-latin-400-normal.woff2', weight: '400', style: 'normal' },
    { path: './fonts/hanken-grotesk-latin-500-normal.woff2', weight: '500', style: 'normal' },
    { path: './fonts/hanken-grotesk-latin-600-normal.woff2', weight: '600', style: 'normal' },
    { path: './fonts/hanken-grotesk-latin-700-normal.woff2', weight: '700', style: 'normal' },
    { path: './fonts/hanken-grotesk-latin-800-normal.woff2', weight: '800', style: 'normal' },
  ],
  variable: '--font-hanken',
  display: 'swap',
  fallback: ['system-ui', 'Arial', 'sans-serif'],
});

export const plex = localFont({
  src: [
    { path: './fonts/ibm-plex-mono-latin-400-normal.woff2', weight: '400', style: 'normal' },
    { path: './fonts/ibm-plex-mono-latin-500-normal.woff2', weight: '500', style: 'normal' },
    { path: './fonts/ibm-plex-mono-latin-600-normal.woff2', weight: '600', style: 'normal' },
  ],
  variable: '--font-plex',
  display: 'swap',
  preload: false,
  fallback: ['ui-monospace', 'Courier New', 'monospace'],
});
