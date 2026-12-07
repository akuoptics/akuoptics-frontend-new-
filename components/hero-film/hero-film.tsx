'use client';

import { useEffect, useRef } from 'react';
import { hanken, plex } from '@/app/fonts';
import { Header } from '../header';
import { useMotion } from '../motion';
import { heroContent } from './hero-content';
import './hero-film.css';

const HAND_SRC = '/hero/hand.webp';
const INTRO_LEN = 7.4; // seconds of headline intro before the app tour
const HOLD_AT = 4.55; // if the film has not loaded yet, the intro waits here

type Film = {
  introLen: number;
  total: number;
  apply: (t: number, w?: number) => void;
  /** where the action is across the iPad, for the phone framing */
  focus: () => { x: number; at: 'left' | 'right' | 'mid' | 'tip' };
  destroy: () => void;
};

/* ---------- easing ---------- */
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const outC = (p: number) => 1 - Math.pow(1 - p, 3);
const inoutC = (p: number) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2);
const seg = (t: number, t0: number, d: number, ease = outC) => ease(clamp01((t - t0) / d));
const mix = (a: number, b: number, p: number) => a + (b - a) * p;

/* ---------- background constants (1920 x 1080 space) ---------- */
// x, y, speed x, speed y, reach x, reach y for each colour cloud
const BLOBS_LIGHT = [[1250, 420, 0.12, 0.1, 260, 160], [-380, -470, 0.1, 0.13, 300, 140], [-520, 330, 0.08, 0.11, 220, 200], [200, 640, 0.07, 0.09, 420, 70], [1150, -480, 0.11, 0.08, 280, 150]];
const BLOBS_DARK = [[-200, -260, 0.13, 0.09, 240, 140], [-260, -300, 0.11, 0.15, 300, 160], [1120, -220, 0.09, 0.12, 260, 180], [300, 560, 0.07, 0.1, 420, 90], [1300, 40, 0.16, 0.08, 200, 200]];
// Phones paint the five clouds into one small canvas instead of moving five
// huge layers. Same order as the .hf-blob elements (b5, b1, b4, b3, b2):
// size, then colour, centre strength and mid strength (matches the CSS).
const BLOB_SHAPES = [[1200, 1000], [1300, 1000], [1000, 900], [1400, 820], [1100, 900]];
const BLOB_RGB_LIGHT = [[59, 86, 128, 0.28, 0.09], [52, 112, 228, 0.55, 0.18], [143, 178, 226, 0.3, 0.1], [223, 154, 62, 0.55, 0.18], [96, 156, 245, 0.5, 0.16]];
const BLOB_RGB_DARK = [[59, 86, 128, 0.42, 0.12], [31, 99, 224, 0.75, 0.28], [59, 86, 128, 0.42, 0.12], [223, 154, 62, 0.62, 0.2], [111, 168, 255, 0.55, 0.18]];
// y centre, thickness, amplitude, wavelength, speed, phase for each colour wave
const RIBBONS = [[320, 300, 90, 1500, 1.1, 0], [540, 330, 120, 1300, -1.4, 2], [780, 360, 110, 1700, 1.7, 4], [990, 380, 130, 1400, -1.2, 1]];
const RIBBON_COLOURS = [
  ['rgba(59,86,128,0)', 'rgba(59,86,128,.3)', 'rgba(52,112,228,.38)', 'rgba(52,112,228,0)'],
  ['rgba(143,178,226,0)', 'rgba(143,178,226,.36)', 'rgba(111,168,255,.42)', 'rgba(111,168,255,0)'],
  ['rgba(52,112,228,0)', 'rgba(52,112,228,.55)', 'rgba(143,192,255,.6)', 'rgba(143,192,255,0)'],
  ['rgba(240,184,100,0)', 'rgba(232,168,80,.6)', 'rgba(246,205,132,.5)', 'rgba(246,205,132,0)'],
];
const DUST_LIGHT = [[59, 111, 212], [88, 120, 200], [140, 120, 170], [214, 130, 90], [223, 140, 70]];
const DUST_DARK = [[111, 168, 255], [150, 180, 255], [190, 170, 220], [240, 180, 120], [246, 190, 110]];

// Thin flowing lines for the dark background, built once.
const LINE_PATHS = Array.from({ length: 15 }, (_, i) => {
  const y = 120 + i * 62;
  let d = `M0 ${y}`;
  for (let x = 0; x < 3840; x += 480) {
    const lift = (Math.floor(x / 480) % 2 === 0 ? 70 : -70) * (1 + 0.25 * ((i % 3) - 1));
    d += ` Q ${x + 240} ${y + lift} ${x + 480} ${y}`;
  }
  return { d, w: i % 3 ? 1.2 : 1.8 };
});

/* ---------- phones: a livelier speck field drawn in screen pixels ---------- */
type MField = { n: number; band: Uint8Array; u: Float32Array; v: Float32Array; p: Float32Array; a: Float32Array; s: Float32Array; c: Uint8Array };
function buildField(count: number): MField {
  const band = new Uint8Array(count), u = new Float32Array(count), v = new Float32Array(count), p = new Float32Array(count);
  const a = new Float32Array(count), s = new Float32Array(count), c = new Uint8Array(count);
  let seed = 11;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  for (let i = 0; i < count; i++) {
    const r = rnd();
    band[i] = r < 0.58 ? 0 : r < 0.9 ? 1 : 2; // main wave, crossing wave, floating specks
    u[i] = rnd();
    const g = (rnd() + rnd() + rnd() + rnd() - 2) / 2;
    v[i] = band[i] === 2 ? rnd() : g;
    p[i] = rnd() * 6.283;
    a[i] = band[i] === 2 ? 0.25 + 0.5 * rnd() : Math.max(0, 1 - Math.abs(g) * 1.2) * (0.4 + 0.6 * rnd());
    s[i] = 0.6 + rnd() * 0.8;
    c[i] = Math.min(23, Math.floor(Math.min(0.999, Math.max(0, u[i] + (rnd() - 0.5) * 0.15)) * 24));
  }
  return { n: count, band, u, v, p, a, s, c };
}

/* typewriter: which text is showing at time T, and when the last line finished typing */
const TYPE_START = 6.4, HOLD = 2.4, DEL = 0.032, GAP = 0.3, TYPE = 0.07;
function typeState(T: number, lines: string[]) {
  const steps = lines.map((cur, i) => {
    const next = lines[(i + 1) % lines.length];
    let k = 0;
    while (k < cur.length && k < next.length && cur[k] === next[k]) k++;
    if (lines.length === 1) k = 0;
    const del = (cur.length - k) * DEL, typ = (next.length - k) * TYPE;
    return { cur, next, keep: k, del, typ, len: HOLD + del + GAP + typ };
  });
  const cycle = steps.reduce((sum, s) => sum + s.len, 0);
  let t = T - TYPE_START;
  if (t < 0) return { text: lines[0], typing: false, sinceDone: 99 };
  const loops = Math.floor(t / cycle);
  t -= loops * cycle;
  for (const s of steps) {
    if (t < s.len) {
      if (t < HOLD) return { text: s.cur, typing: false, sinceDone: loops || s !== steps[0] ? t : 99 };
      t -= HOLD;
      if (t < s.del) return { text: s.cur.slice(0, s.cur.length - Math.floor(t / DEL)), typing: true, sinceDone: 99 };
      t -= s.del;
      if (t < GAP) return { text: s.cur.slice(0, s.keep), typing: false, sinceDone: 99 };
      t -= GAP;
      return { text: s.next.slice(0, s.keep + Math.floor(t / TYPE) + 1), typing: true, sinceDone: 99 };
    }
    t -= s.len;
  }
  return { text: lines[0], typing: false, sinceDone: 99 };
}

function buildDust(count: number) {
  const U = new Float32Array(count), V = new Float32Array(count), P = new Float32Array(count), A = new Float32Array(count), B = new Uint8Array(count);
  let seed = 7;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  for (let i = 0; i < count; i++) {
    const u = rnd();
    U[i] = u;
    const g = (rnd() + rnd() + rnd() + rnd() - 2) / 2;
    V[i] = g;
    P[i] = rnd() * 6.283;
    A[i] = Math.max(0, 1 - Math.abs(g) * 1.25) * (0.35 + 0.65 * rnd());
    B[i] = Math.min(23, Math.floor(Math.min(0.999, Math.max(0, u + (rnd() - 0.5) * 0.12)) * 24));
  }
  const order = Uint32Array.from({ length: count }, (_, i) => i).sort((a, b) => B[a] - B[b]);
  return { count, U, V, P, A, B, order };
}
function dustColours(stops: number[][]) {
  return Array.from({ length: 24 }, (_, b) => {
    const f = (b / 23) * (stops.length - 1), i = Math.min(stops.length - 2, Math.floor(f)), r = f - i;
    const c = stops[i].map((v, j) => Math.round(v + (stops[i + 1][j] - v) * r));
    return `rgb(${c[0]},${c[1]},${c[2]})`;
  });
}

export function HeroFilm() {
  const { paused } = useMotion();
  const pausedRef = useRef(paused);
  const rootRef = useRef<HTMLElement>(null);
  const kick = useRef<() => void>(() => {});

  useEffect(() => {
    pausedRef.current = paused;
    kick.current();
  }, [paused]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const $ = <T extends Element>(sel: string) => root.querySelector(sel) as T;
    const h1 = $<HTMLElement>('.hf-h1'), ctas = $<HTMLElement>('.hf-ctas'), header = $<HTMLElement>('.hf-header');
    const bgBox = $<HTMLElement>('.hf-bgbox'), stageBox = $<HTMLElement>('.hf-stagebox'), stage = $<HTMLElement>('.hf-stage');
    const blobs = [...root.querySelectorAll<HTMLElement>('.hf-blob')];
    const blobCv = $<HTMLCanvasElement>('.hf-blobs'), bctx = blobCv.getContext('2d');
    const lines = $<SVGElement>('.hf-lines');
    const ribbons = $<HTMLCanvasElement>('.hf-ribbons'), rctx = ribbons.getContext('2d');
    const dustEl = $<HTMLCanvasElement>('.hf-dust'), dctx = dustEl.getContext('2d');
    const fieldEl = $<HTMLCanvasElement>('.hf-dust-m'), fctx = fieldEl.getContext('2d');
    const typedEl = $<HTMLElement>('.hf-typed-text'), caret = $<HTMLElement>('.hf-caret');
    const goldBtn = $<HTMLElement>('.hf-btn-gold');
    const typeLines = (heroContent.rotating.length ? heroContent.rotating : [heroContent.highlight]).filter(Boolean);
    let field: MField | null = null, fieldDpr = 1, isMobile = false, lastTyped = '';
    // Phones show a part of the iPad film, cropped by the screen's edges; it
    // pans across the iPad to where the action is (see draw()).
    const phone = { k: 0.55, x: -40, v: 0, y: 0 };
    const placePhone = () => {
      stageBox.style.transform = `translate(${(-(254 + phone.x) * phone.k).toFixed(1)}px, ${phone.y.toFixed(1)}px) scale(${phone.k.toFixed(4)})`;
    };
    // Glide (a spring, so it eases in and out) towards the film's action: the
    // sidebar, a fingertip, a zoomed-in spot or a floating card.
    const panPhone = (dt: number) => {
      if (!film || dt <= 0) return;
      const vw = W / phone.k, f = film.focus();
      // a fingertip or a zoom shows the half of the iPad it is in, bezel and all
      const half = f.x < 706 ? -40 : 1452 - vw;
      let to = f.at === 'left' ? f.x : f.at === 'right' ? f.x - vw : half;
      to = vw >= 1500 ? (1412 - vw) / 2 : Math.min(1700 - vw, Math.max(-300, to));
      const w = 3.2;
      phone.v += (w * w * (to - phone.x) - 2 * w * phone.v) * dt;
      phone.x += phone.v * dt;
    };
    const words = [...h1.querySelectorAll<HTMLElement>('.w')];
    const lineCount = words.filter(w => !w.closest('.hi')).length;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const nav = navigator as Navigator & { deviceMemory?: number };
    const lowEnd = (nav.hardwareConcurrency || 8) <= 4 || (nav.deviceMemory || 8) <= 4;
    const dark = () => document.documentElement.dataset.theme === 'dark';
    let isDark = dark();
    let dust = buildDust(window.innerWidth < 900 || lowEnd ? 14000 : 30000);
    let dCols = dustColours(isDark ? DUST_DARK : DUST_LIGHT);
    const ribbonBlur = rctx && 'filter' in rctx;

    /* ---------- layout ---------- */
    let W = 0, H = 0, k = 1, bgk = 1, dustScale = 1;
    const intro = { s0: 4.8, sP: 1.4, hc: [0, 0], f0: [0, 0], fL: [0, 0], fF: [0, 0], target: [0, 0] };
    const measure = () => {
      W = root.clientWidth;
      H = root.clientHeight;
      bgk = Math.max(W / 1920, H / 1080);
      root.style.setProperty('--bgk', String(bgk));
      // the speck canvas only needs as many pixels as it covers on screen
      const want = bgk * (window.devicePixelRatio || 1) < 0.75 ? 0.5 : 1;
      if (want !== dustScale || dustEl.width === 0) {
        dustScale = want;
        dustEl.width = 1920 * want;
        dustEl.height = 840 * want; // the specks live in the lower band only
      }
      isMobile = W < 900;
      // Colour waves: phones, and browsers without canvas blur (Safari), paint
      // them tiny so stretching them up melts them into the background.
      const rw = isMobile ? 40 : ribbonBlur ? 240 : 60, rh = Math.round((rw * 131) / 240);
      if (ribbons.width !== rw) {
        ribbons.width = rw;
        ribbons.height = rh;
      }
      if (isMobile) {
        fieldDpr = 1; // one canvas pixel per screen point; the specks are tiny squares anyway
        if (fieldEl.width !== Math.round(W * fieldDpr) || fieldEl.height !== Math.round(H * fieldDpr)) {
          fieldEl.width = Math.round(W * fieldDpr);
          fieldEl.height = Math.round(H * fieldDpr);
        }
        if (!field) field = buildField(lowEnd ? 9000 : 15000);
      }
      if (W >= 900) {
        k = W / 1920;
        stageBox.style.transform = `translate(0px, ${96 - 100 * k}px) scale(${k})`;
      } else {
        // Phones: the iPad (1412 x 1000 at x 254, y 372 in the 1920 box) sits
        // just under the buttons, about 830 of its pixels (a little over half)
        // across the screen, so its full height fits on most phones (wider
        // screens see more of it). The x is set each frame by panPhone().
        const copy = ctas.offsetParent as HTMLElement | null;
        const copyBottom = (copy ? copy.offsetTop : 96) + ctas.offsetTop + ctas.offsetHeight;
        k = phone.k = Math.min(0.51, W / 835);
        phone.y = copyBottom + 30 - 372 * k;
        placePhone();
      }
      // headline geometry, measured without any transform applied
      const prev = h1.style.transform;
      h1.style.transform = 'none';
      const rr = root.getBoundingClientRect(), hr = h1.getBoundingClientRect();
      const rects = words.map(w => w.getBoundingClientRect());
      h1.style.transform = prev;
      const centre = (a: DOMRect[]) => {
        const l = Math.min(...a.map(r => r.left)), r = Math.max(...a.map(r => r.right));
        const t = Math.min(...a.map(r => r.top)), b = Math.max(...a.map(r => r.bottom));
        return [(l + r) / 2 - rr.left, (t + b) / 2 - rr.top, r - l];
      };
      intro.hc = [hr.left + hr.width / 2 - rr.left, hr.top + hr.height / 2 - rr.top];
      const c0 = centre(rects.slice(0, 1)), cL = centre(rects.slice(0, Math.max(1, lineCount))), cF = centre(rects);
      intro.f0 = [c0[0], c0[1]];
      intro.fL = [cL[0], cL[1]];
      intro.fF = [cF[0], cF[1]];
      intro.s0 = Math.min(4.8, (0.46 * W) / Math.max(1, c0[2]));
      intro.sP = Math.min(1.4, (0.94 * W) / Math.max(1, cF[2]));
      intro.target = [W / 2, Math.min(H, window.innerHeight) / 2];
    };

    /* ---------- headline intro ---------- */
    const drawIntro = (T: number) => {
      const { s0, sP, hc, f0, fL, fF, target } = intro;
      const multi = lineCount > 1;
      let s = mix(s0, s0 * 0.875, seg(T, 0, 1));
      s = mix(s, sP, seg(T, 1.1, 1, inoutC));
      s = mix(s, 1, seg(T, 4.1, 0.9, inoutC));
      let fx = f0[0], fy = f0[1];
      const pL = multi ? seg(T, 1.1, 1, inoutC) : 0;
      fx = mix(fx, fL[0], pL);
      fy = mix(fy, fL[1], pL);
      const pF = seg(T, multi ? 2.45 : 1.1, multi ? 0.6 : 1, inoutC);
      fx = mix(fx, fF[0], pF);
      fy = mix(fy, fF[1], pF);
      const anchor = 1 - seg(T, 4.1, 0.9, inoutC);
      const tx = anchor * (target[0] - hc[0] - s * (fx - hc[0]));
      const ty = anchor * (target[1] - hc[1] - s * (fy - hc[1]));
      h1.style.transform = `translate(${tx}px, ${ty}px) scale(${s})`;
      let li = 0, hi = 0;
      words.forEach((w, i) => {
        let t0: number, d = 0.5;
        if (i === 0) { t0 = 0; d = 0.6; }
        else if (!w.closest('.hi')) t0 = 1.55 + li++ * 0.2;
        else t0 = 2.5 + hi++ * 0.25;
        const o = seg(T, t0, d);
        w.style.opacity = String(o);
        w.style.transform = o < 1 ? `translateY(${(1 - o) * 30}px)` : '';
        // blurring giant words is too heavy for phones; they rise and fade instead
        w.style.filter = o < 1 && !isMobile ? `blur(${(1 - o) * 10}px)` : '';
      });
      const nO = seg(T, 4.8, 0.5), cO = seg(T, 4.95, 0.5);
      header.style.opacity = String(nO);
      header.style.visibility = nO > 0 ? 'visible' : 'hidden';
      ctas.style.opacity = String(cO);
      ctas.style.transform = cO < 1 ? `translateY(${(1 - cO) * 24}px)` : '';
      ctas.style.visibility = cO > 0 ? 'visible' : 'hidden';
      if (isMobile && !reduce) drawMobileLife(T);
      else if (root.classList.contains('hf-typing') || root.classList.contains('hf-live')) {
        root.classList.remove('hf-typing', 'hf-live');
        goldBtn.style.transform = '';
      }
    };

    /* ---------- phones: typewriter headline and living buttons ---------- */
    const drawMobileLife = (T: number) => {
      const live = T >= 5.6;
      root.classList.toggle('hf-live', live);
      root.classList.toggle('hf-typing', T >= TYPE_START);
      if (T >= TYPE_START) {
        const st = typeState(T, typeLines);
        if (st.text !== lastTyped) { typedEl.textContent = st.text; lastTyped = st.text; }
        caret.classList.toggle('is-typing', st.typing);
        // the gold button pops each time a new line finishes typing
        const d = st.sinceDone, pop = d < 0.5 ? Math.sin(Math.PI * (d / 0.5)) : 0;
        goldBtn.style.transform = `scale(${1 + 0.08 * pop + 0.015 * Math.sin(T * 2.4)})`;
      } else if (live) {
        // first entrance: a springy pop as the buttons arrive
        const p = clamp01((T - 4.95) / 0.7), spring = 1 + Math.sin(p * Math.PI * 1.5) * (1 - p) * 0.12;
        goldBtn.style.transform = `scale(${spring})`;
      }
    };

    /* ---------- background ---------- */
    const drawRibbons = (t: number, calm: number) => {
      if (!rctx || isDark) return;
      const rw = ribbons.width, rh = ribbons.height, sx = rw / 2200, sy = rh / 1200;
      rctx.setTransform(1, 0, 0, 1, 0, 0);
      rctx.clearRect(0, 0, rw, rh);
      if (ribbonBlur) rctx.filter = `blur(${rw < 100 ? 2.5 : 8}px)`;
      rctx.setTransform(sx, 0, 0, sy, 0, 0);
      RIBBONS.forEach(([y0, th, amp, wl, sp, ph], r) => {
        const grad = rctx.createLinearGradient(0, 0, 2200, 0);
        const cs = RIBBON_COLOURS[r];
        grad.addColorStop(0, cs[0]); grad.addColorStop(0.35, cs[1]); grad.addColorStop(0.75, cs[2]); grad.addColorStop(1, cs[3]);
        rctx.beginPath();
        const N = 22, top: number[][] = [], bot: number[][] = [];
        for (let i = 0; i <= N; i++) {
          const x = (i * 2200) / N, a = (x / wl) * 6.283 + t * sp + ph;
          const c = y0 + amp * Math.sin(a) + amp * 0.35 * Math.sin(a * 1.9 + t * sp * 0.6);
          const h = th * (0.75 + 0.35 * Math.sin(a * 0.7 + ph + t * 0.5));
          top.push([x, c - h / 2]);
          bot.push([x, c + h / 2]);
        }
        rctx.moveTo(top[0][0], top[0][1]);
        top.forEach(p => rctx.lineTo(p[0], p[1]));
        for (let i = bot.length - 1; i >= 0; i--) rctx.lineTo(bot[i][0], bot[i][1]);
        rctx.closePath();
        rctx.fillStyle = grad;
        rctx.fill();
      });
      // a faint wash behind white, never bold bands
      ribbons.style.opacity = String((isMobile ? 0.2 : 0.3) * calm);
    };
    const drawDust = (t: number, o: number) => {
      if (!dctx) return;
      dustEl.style.opacity = String(o * (isDark ? 0.95 : 1));
      dctx.setTransform(dustScale, 0, 0, dustScale, 0, -240 * dustScale);
      dctx.clearRect(0, 240, 1920, 840);
      if (o <= 0) return;
      const { count, U, V, P, A, B, order } = dust;
      const size = dustScale < 1 ? 2.6 : 1.9;
      let cur = -1;
      for (let n = 0; n < count; n++) {
        const i = order[n], u = U[i], v = V[i];
        const edge = Math.min(1, u * 5, (1 - u) * 4), a = A[i] * edge;
        if (a < 0.04) continue;
        const x = -120 + u * 2160;
        const c = 800 + 160 * Math.sin(u * 3.1 + t * 0.45) + 60 * Math.sin(u * 7.3 - t * 0.6) - 120 * u;
        const th = 250 + 120 * Math.sin(u * 2.4 - t * 0.35);
        const y = c + v * th + 18 * Math.sin(u * 11 + t * 0.8) * v + 4 * Math.sin(t * 1.3 + P[i]);
        if (B[i] !== cur) { cur = B[i]; dctx.fillStyle = dCols[cur]; }
        dctx.globalAlpha = a;
        dctx.fillRect(x, y, size, size);
      }
      dctx.globalAlpha = 1;
    };
    // Phones: the specks are written straight into a pixel buffer and sent to
    // the canvas once per frame, instead of thousands of separate draws.
    let fImg: ImageData | null = null, fBuf: Uint32Array | null = null, fPackedFor: string[] | null = null;
    const fPacked = new Uint32Array(24);
    const drawField = (t: number, o: number) => {
      if (!fctx || !field) return;
      const w = fieldEl.width, h = fieldEl.height, f = field;
      if (w < 2 || h < 2) return;
      fieldEl.style.opacity = String(o);
      if (!fImg || fImg.width !== w || fImg.height !== h) {
        fImg = fctx.createImageData(w, h);
        fBuf = new Uint32Array(fImg.data.buffer);
      }
      const buf = fBuf!;
      buf.fill(0);
      if (o <= 0) { fctx.putImageData(fImg, 0, 0); return; }
      if (fPackedFor !== dCols) {
        dCols.forEach((col, i) => {
          const [r, g, b] = (col.match(/\d+/g) || ['0', '0', '0']).map(Number);
          fPacked[i] = (b << 16) | (g << 8) | r;
        });
        fPackedFor = dCols;
      }
      for (let i = 0; i < f.n; i++) {
        const b = f.band[i];
        // specks flow sideways along their wave, so the whole field keeps travelling
        let u = f.u[i] + t * (b === 0 ? 0.018 : b === 1 ? -0.026 : 0.006) * f.s[i];
        u -= Math.floor(u);
        let x: number, y: number, a = f.a[i];
        if (b === 2) {
          x = u * w + 14 * Math.sin(t * 0.7 + f.p[i]);
          y = h * (0.32 + 0.66 * f.v[i]) - ((t * 9 * f.s[i]) % (h * 0.5)) + h * 0.25;
          a *= 0.5 + 0.5 * Math.sin(t * 2.2 * f.s[i] + f.p[i]); // twinkle
        } else if (b === 0) {
          x = -0.15 * w + u * 1.3 * w;
          const c = h * 0.68 + h * 0.11 * Math.sin(u * 5.2 + t * 0.9) + h * 0.04 * Math.sin(u * 11 - t * 1.3) - h * 0.12 * u;
          const th = h * (0.24 + 0.08 * Math.sin(u * 3 - t * 0.6));
          y = c + f.v[i] * th + 5 * Math.sin(t * 1.6 + f.p[i]);
          a *= Math.min(1, u * 6, (1 - u) * 5);
        } else {
          x = -0.15 * w + u * 1.3 * w;
          const c = h * 0.82 + h * 0.09 * Math.sin(u * 4.1 - t * 1.1 + 2) - h * 0.08 * Math.sin(u * 2 + t * 0.5);
          const th = h * 0.11;
          y = c + f.v[i] * th + 4 * Math.sin(t * 1.9 + f.p[i]);
          a *= Math.min(1, u * 6, (1 - u) * 5) * 0.85;
        }
        if (a < 0.04 || x < 0 || y < 0 || x >= w - 1 || y >= h - 1) continue;
        // a 2 x 2 speck; where specks overlap the stronger one wins
        // fainter in light mode so the specks sit back in the white
        const al = Math.min(255, (a * (isDark ? 1.1 : 0.6) * 255) | 0), idx = (y | 0) * w + (x | 0);
        if (buf[idx] >>> 24 >= al) continue;
        const px = ((al << 24) | fPacked[b === 1 ? 23 - f.c[i] : f.c[i]]) >>> 0;
        buf[idx] = px; buf[idx + 1] = px; buf[idx + w] = px; buf[idx + w + 1] = px;
      }
      fctx.putImageData(fImg, 0, 0);
    };
    // Phones: the colour clouds, painted small and stretched (they are soft anyway).
    type BlobPos = { dx: number; dy: number; s: number; o: number };
    const drawBlobs = (at: (i: number) => BlobPos) => {
      if (!bctx) return;
      const sc = 240 / 1920, cols = isDark ? BLOB_RGB_DARK : BLOB_RGB_LIGHT;
      bctx.setTransform(1, 0, 0, 1, 0, 0);
      bctx.globalAlpha = 1;
      bctx.clearRect(0, 0, 240, 135);
      BLOB_SHAPES.forEach(([bw, bh], i) => {
        const p = at(i), [r, g, b, a0, a1] = cols[i];
        bctx.setTransform((bw / 2) * p.s * sc, 0, 0, (bh / 2) * p.s * sc, (p.dx + bw / 2) * sc, (p.dy + bh / 2) * sc);
        const gr = bctx.createRadialGradient(0, 0, 0, 0, 0, 1);
        gr.addColorStop(0, `rgba(${r},${g},${b},${a0})`);
        gr.addColorStop(0.55, `rgba(${r},${g},${b},${a1})`);
        gr.addColorStop(1, `rgba(${r},${g},${b},0)`);
        bctx.globalAlpha = clamp01(p.o);
        bctx.fillStyle = gr;
        bctx.fillRect(-1, -1, 2, 2);
      });
      bctx.globalAlpha = 1;
    };
    let slowAt = -1;
    const drawBackground = (bt: number, T: number) => {
      // in light mode the colours stay quiet while the headline plays
      const calm = isDark ? 1 : T < 5.2 ? 0.18 : Math.min(1, 0.18 + ((T - 5.2) / 1.6) * 0.82);
      const boost = (T < INTRO_LEN ? 1 : Math.max(0.78, 1 - (T - INTRO_LEN) * 0.06)) * calm;
      const B = isDark ? BLOBS_DARK : BLOBS_LIGHT, amt = isMobile ? (isDark ? 0.45 : 0.22) : isDark ? 0.28 : 0.22; // faint: the colour is a tint, not a feature
      const blobAt = (i: number): BlobPos => {
        const [x, y, fx, fy, ax, ay] = B[i];
        return { dx: x + ax * Math.sin(bt * fx + i * 1.7), dy: y + ay * Math.cos(bt * fy + i * 0.9), s: 1 + 0.12 * Math.sin(bt * 0.21 + i), o: amt * boost * (0.85 + 0.15 * Math.sin(bt * 0.4 + i * 2)) };
      };
      if (!isMobile) {
        blobs.forEach((b, i) => {
          const p = blobAt(i);
          b.style.transform = `translate(${p.dx}px, ${p.dy}px) scale(${p.s})`;
          b.style.opacity = String(p.o);
        });
      }
      if (isDark) lines.style.transform = `translateX(${-((bt * 38) % 1920)}px) translateY(${18 * Math.sin(bt * 0.3)}px)`;
      // the colour waves and specks move slowly, so 30 redraws a second is plenty
      if (Math.abs(bt - slowAt) >= 1 / 31 || bt < slowAt) {
        slowAt = bt;
        drawRibbons(bt, calm);
        if (isMobile) drawBlobs(blobAt);
        if (isMobile) drawField(bt, Math.min(1, bt / 0.9));
        else drawDust(bt, Math.min(1, bt / 0.9));
      }
    };

    /* ---------- film (lazy) ---------- */
    let film: Film | null = null;
    let loading = false;
    let alive = true;
    const loadFilm = async (): Promise<void> => {
      if (loading) return;
      loading = true;
      let f: Film | null = null;
      let builtDark = isDark;
      try {
        const [{ createFilm }] = await Promise.all([
          import('./film'),
          (async () => { const img = new Image(); img.src = HAND_SRC; try { await img.decode(); } catch {} })(),
        ]);
        // A hero that was torn down while the code loaded (dev remounts) must not
        // build: it would wipe the live hero's iPad and leave the stage empty.
        if (!alive) return;
        builtDark = isDark;
        f = (await createFilm({ stage, dark: builtDark, handSrc: HAND_SRC })) as Film;
      } finally {
        loading = false;
      }
      if (!f) return;
      if (!alive) { f.destroy(); return; }
      if (builtDark !== isDark) { f.destroy(); return loadFilm(); } // theme changed while loading
      film = f;
      total = f.total;
      film.apply(T, wall);
      kick.current();
    };
    // Start fetching the iPad film as soon as the hero starts, so it
    // is ready before the intro reaches HOLD_AT and the iPad rises on time.
    const startLoad = () => void loadFilm();

    /* ---------- clock ---------- */
    let T = reduce ? INTRO_LEN + 1.2 : 0;
    // wall keeps counting when the tour loops back, so the iPad's gentle sway never jumps
    let wall = T;
    // phones: the film's own clock (the headline keeps its own, T); it waits
    // where the iPad starts to rise until the film has loaded
    let ft = T;
    let total = 150.4;
    let bt = reduce ? 6 : 0;
    let raf = 0, last = 0, onScreen = true, lite = false, slowAvg = 1 / 60;
    const running = () => !reduce && onScreen && !pausedRef.current && document.visibilityState === 'visible';
    const draw = () => {
      drawIntro(T);
      drawBackground(bt, wall);
      if (film) film.apply(isMobile ? ft : Math.min(T, total), wall);
      if (isMobile) placePhone();
    };
    const frame = (now: number) => {
      raf = 0;
      if (!running()) return;
      // up to a quarter second per frame, so a slow phone still plays the intro
      // at its real speed instead of in slow motion
      const dt = Math.min(0.25, (now - (last || now)) / 1000);
      last = now;
      // If this device struggles, drop the costliest extras and keep the story.
      if (!lite && dt > 0) {
        slowAvg = slowAvg * 0.95 + dt * 0.05;
        if (bt > 2 && slowAvg > 0.028) {
          lite = true;
          root.classList.add('hf-lite');
          dust = buildDust(8000);
          if (field) field = buildField(8000);
        }
      }
      bt += dt;
      if (isMobile) {
        T += dt; // the typewriter headline
        if (film || ft < 5.05) {
          ft = film ? ft + dt : Math.min(5.05, ft + dt);
          wall += dt;
          if (film && ft >= total) ft = film.introLen + (ft - total);
        }
        panPhone(dt);
      } else if (film || T < HOLD_AT) {
        T += dt;
        wall += dt;
        // the app tour loops forever: after the finale it starts again from the dashboard
        if (film && T >= total) T = film.introLen + (T - total);
        else if (!film) T = Math.min(total, T);
      }
      draw();
      raf = requestAnimationFrame(frame);
    };
    kick.current = () => {
      if (running() && !raf) { last = 0; raf = requestAnimationFrame(frame); }
      else if (!running()) draw();
    };

    measure();
    root.dataset.state = 'run';
    draw();
    startLoad();
    const settle = () => {
      measure();
      if (!film) void loadFilm();
      if (!isMobile && T > total) T = total;
      draw();
    };
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => alive && settle());
    kick.current();

    /* ---------- watchers ---------- */
    const ro = new ResizeObserver(() => settle());
    ro.observe(root);
    const io = new IntersectionObserver(([e]) => { onScreen = e.isIntersecting; kick.current(); });
    io.observe(root);
    const onVis = () => kick.current();
    document.addEventListener('visibilitychange', onVis);
    const mo = new MutationObserver(() => {
      if (dark() === isDark) return;
      isDark = dark();
      dCols = dustColours(isDark ? DUST_DARK : DUST_LIGHT);
      if (film) { film.destroy(); film = null; void loadFilm(); }
      draw();
    });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    const onResize = () => {
      const n = lite ? 8000 : window.innerWidth < 900 || lowEnd ? 14000 : 30000;
      if (n !== dust.count) dust = buildDust(n);
    };
    window.addEventListener('resize', onResize);

    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      mo.disconnect();
      document.removeEventListener('visibilitychange', onVis);
      window.removeEventListener('resize', onResize);
      if (film) film.destroy();
      kick.current = () => {};
    };
  }, []);

  const lineWords = heroContent.line.trim().split(/\s+/).filter(Boolean);
  const hiWords = heroContent.highlight.trim().split(/\s+/).filter(Boolean);
  const { primary, secondary } = heroContent;

  return (
    <div className={`hf-wrap ${hanken.variable} ${plex.variable}`}>
      <section ref={rootRef} className="hf" data-state="pre">
        <div className="hf-bg" aria-hidden="true">
          <canvas className="hf-dust-m" width={0} height={0} />
          <div className="hf-bgbox">
            <div className="hf-blob b5" />
            <div className="hf-blob b1" />
            <div className="hf-blob b4" />
            <div className="hf-blob b3" />
            <div className="hf-blob b2" />
            <canvas className="hf-blobs" width={240} height={135} />
            <canvas className="hf-ribbons" width={240} height={131} />
            <svg className="hf-lines" viewBox="0 0 3840 1080">
              <defs>
                <linearGradient id="hf-lg" x1="0" x2="1">
                  <stop offset="0" stopColor="#6FA8FF" stopOpacity=".05" />
                  <stop offset=".25" stopColor="#6FA8FF" stopOpacity=".32" />
                  <stop offset=".5" stopColor="#DF9A3E" stopOpacity=".22" />
                  <stop offset=".75" stopColor="#6FA8FF" stopOpacity=".32" />
                  <stop offset="1" stopColor="#6FA8FF" stopOpacity=".05" />
                </linearGradient>
              </defs>
              {LINE_PATHS.map((p, i) => (
                <path key={i} d={p.d} stroke="url(#hf-lg)" strokeWidth={p.w} fill="none" />
              ))}
            </svg>
            <canvas className="hf-dust" width={0} height={0} />
            <div className="hf-dots" />
            <div className="hf-vig" />
          </div>
        </div>

        <div className="hf-header">
          <Header />
        </div>

        <div className="hf-copy">
          <h1 className="hf-h1">
            {lineWords.map((w, i) => (
              <span key={`l${i}`}>
                <span className="w">{w}</span>{' '}
              </span>
            ))}
            {hiWords.length > 0 && (
              <span className="hi">
                {hiWords.map((w, i) => (
                  <span key={`h${i}`} className="hw">
                    <span className="w">{w}</span>
                    {i < hiWords.length - 1 ? ' ' : ''}
                  </span>
                ))}
                <span className="hf-typed" aria-hidden="true">
                  <span className="hf-typed-text" />
                  <span className="hf-caret" aria-hidden="true" />
                </span>
              </span>
            )}
          </h1>
          <div className="hf-ctas">
            <a href={primary.href} className="hf-btn hf-btn-gold" {...(primary.newTab ? { target: '_blank', rel: 'noreferrer' } : {})}>
              {primary.label}
            </a>
            <a href={secondary.href} className="hf-btn hf-btn-ghost" {...(secondary.newTab ? { target: '_blank', rel: 'noreferrer' } : {})}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z" />
              </svg>
              {secondary.label}
            </a>
          </div>
        </div>

        <div className="hf-stagebox" role="img" aria-label={heroContent.filmDescription}>
          <div className="hf-stagewrap">
            <div className="hf-stage" />
          </div>
        </div>

      </section>
    </div>
  );
}
