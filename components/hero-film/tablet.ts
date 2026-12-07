/*
 * iPad mockup for the mobile hero: the same app as the desktop film (sidebar,
 * top bar, white cards on the warm page, navy buttons, Hanken Grotesk text and
 * IBM Plex Mono labels), laid out for an iPad held upright so it fits a phone.
 * Four screens follow the typewriter lines: busywork (dashboard), paperwork
 * (patient record), missed recalls (recalls), phone tag (AI front desk).
 * Patient details are sample data, matching the desktop film.
 *
 * Camera: the iPad spins in whole, then a camera zooms into one part of it
 * at a time (about 1.3x on screen), slightly tilted, and pans to where each
 * screen's animation happens. The screen's edges and the hero's bottom crop
 * it, so only a section of the iPad shows, in focus. A hand taps the buttons
 * that get pressed, as in the desktop film. The camera holds still between
 * moves, so the browser redraws the text sharp at the zoomed size.
 * Plain HTML and CSS, loaded only on phones; it moves with transform and
 * opacity, driven by the hero's clock.
 */

const I: Record<string, string> = {
  grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/>',
  cal: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M8 2v4M16 2v4M3 10h18"/>',
  users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
  eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  glasses: '<circle cx="6" cy="15" r="4"/><circle cx="18" cy="15" r="4"/><path d="M10 15a2 2 0 0 1 4 0M2 15 4.5 7.5A2 2 0 0 1 6.4 6H7M22 15l-2.5-7.5A2 2 0 0 0 17.6 6H17"/>',
  bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
  msg: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
  chart: '<path d="M3 3v18h18"/><path d="m19 9-5 5-4-4-3 3"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  down: '<path d="m6 9 6 6 6-6"/>',
  right: '<path d="m9 6 6 6-6 6"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  flask: '<path d="M9 3h6M10 3v6.5L4.5 19a1.5 1.5 0 0 0 1.3 2h12.4a1.5 1.5 0 0 0 1.3-2L14 9.5V3M7 15h10"/>',
  clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
  steth: '<path d="M5 3H4a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1M8 15a6 6 0 0 0 12 0v-3"/><circle cx="20" cy="10" r="2"/>',
  spark: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/>',
  send: '<path d="M22 2 11 13M22 2l-7 20-4-9-9-4z"/>',
};
const svg = (k: string, s = 18) =>
  `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[k]}</svg>`;
const ini = (n: string) => n.split(' ').map(w => w[0]).join('');
const av = (n: string, cls = '') => `<span class="hft-av ${cls}">${ini(n)}</span>`;
const pill = (kind: string, label: string, cls = '') => `<span class="hft-pill ${kind} ${cls}">${label}</span>`;

/* the sidebar, folded to icons as the app does on an upright iPad */
const NAV = ['grid', 'cal', 'users', 'eye', 'glasses', 'bell', 'msg', 'chart'];
const NAV_OF = [0, 2, 5, 6]; // which sidebar item each screen belongs to
const NAV_Y = (i: number) => 78 + i * 50; // top of sidebar item i (matches the CSS)
const CRUMBS = [
  ['Home', 'Dashboard'],
  ['Patients', 'Alice Osborne'],
  ['Growth', 'Recalls'],
  ['Front desk', 'Inbox'],
];

/* ---------- 1. busywork: the dashboard ---------- */
const TILES = [
  ['cal', 'Diary', '12 booked today', ''],
  ['clock', 'Live Queue', 'Patients waiting', '3'],
  ['flask', 'Lab Orders', 'Outstanding jobs', '26'],
  ['msg', 'Patient Queries', 'Open queries', '18'],
];
const QUEUE = [
  ['Penny Shaw', 'Child NHS sight test', 'info', 'With optometrist'],
  ['Hannah Price', 'Glaucoma follow-up', 'neutral', 'Waiting'],
  ['Kevin Marsh', 'Walk-in · frame repair', 'warn', 'Arrived'],
];
const dash =
  '<h2>Good morning, Tom</h2><p class="hft-lead">Thursday 3 December · Elmbrook</p>' +
  '<div class="hft-tiles">' +
  TILES.map(
    ([ic, t, s, b], i) =>
      `<div class="hft-card hft-tile"><span class="hft-ic">${svg(ic, 18)}</span>${b ? `<b class="hft-badge${i === 1 ? ' hft-qbadge' : ''}">${b}</b>` : ''}<b class="hft-tt">${t}</b><span class="hft-ts">${s}</span></div>`,
  ).join('') +
  '</div>' +
  '<div class="hft-takings"><div><span class="hft-mono">Takings today</span><b class="hft-big">£3,482</b><span class="hft-tsub">42 sales today</span></div>' +
  '<svg class="hft-spark" viewBox="0 0 120 44" aria-hidden="true"><path pathLength="1" d="M2 36 L18 30 L32 33 L48 22 L62 26 L78 15 L92 18 L106 9 L118 6"/></svg></div>' +
  `<div class="hft-card hft-queue"><div class="hft-qh"><b><i class="hft-live"></i>Live queue</b><span><b class="hft-qn">2</b> waiting ${svg('right', 14)}</span></div>` +
  QUEUE.map(
    ([n, r, k, s], i) =>
      `<div class="hft-row${i === 2 ? ' hft-qnew' : ''}">${av(n)}<span class="hft-who"><b>${n}</b><em>${r}</em></span>${pill(k, s)}</div>`,
  ).join('') +
  '</div>';

/* ---------- 2. paperwork: a patient record, the eye exam fills itself in ---------- */
const SUMMARY = [
  ['Prescription', '−2.25 / −2.00', 'Tested today'],
  ['Next appointment', 'In 3 weeks', 'CL aftercare'],
];
const EXAM = [
  ['Sphere', '−2.25', '−2.00'],
  ['Visual acuity', '6/6', '6/6'],
  ['Eye pressure', '15 mmHg', '16 mmHg'],
];
const record =
  `<div class="hft-card hft-pt"><div class="hft-pth">${av('Alice Osborne', 'big')}<div><h3>Alice Osborne</h3><p><span class="hft-mono">CX-30417</span>${pill('good', 'Active')}</p></div></div>` +
  `<div class="hft-acts"><span class="hft-btn o">Edit</span><span class="hft-btn o">Book</span><span class="hft-btn o hft-exam">${svg('steth', 15)} Eye exam</span><span class="hft-btn p">${svg('glasses', 15)} Dispense</span></div></div>` +
  '<div class="hft-tabs"><b>Overview</b><span>Clinical</span><span>Contact lens</span><span>Activity</span></div>' +
  '<div class="hft-sum">' +
  SUMMARY.map(([k, v, s]) => `<div class="hft-card hft-si"><span>${k}</span><b>${v}</b><em>${s}</em></div>`).join('') +
  '</div>' +
  `<div class="hft-card hft-ex"><div class="hft-exh"><b>Eye examination</b><span class="hft-swap">${pill('info', 'In progress', 'a')}${pill('good', 'Signed', 'b')}</span></div>` +
  '<div class="hft-er hft-erh"><span></span><span class="hft-mono">Right</span><span class="hft-mono">Left</span></div>' +
  EXAM.map(([k, r, l]) => `<div class="hft-er"><span>${k}</span><b class="hft-ev">${r}</b><b class="hft-ev">${l}</b></div>`).join('') +
  '</div>' +
  `<div class="hft-toast">${svg('check', 16)} Saved · letter sent to the GP</div>`;

/* ---------- 3. missed recalls ---------- */
const RECALLS = [
  ['Daniel Hughes', 'Eye exam · 2 months overdue'],
  ['Ruth Morgan', 'Contact lens check'],
  ['Edward Norris', 'Diabetic review · overdue'],
];
const recalls =
  '<h2>Recalls</h2><p class="hft-lead">Due, reminded and booked back in, on its own</p>' +
  '<div class="hft-stats">' +
  [
    ['Due', '22', 'this month', 'due'],
    ['Reminded', '0', 'text and email', 'sent'],
    ['Booked', '0', 'back in', 'booked'],
  ]
    .map(([k, v, s, c]) => `<div class="hft-card hft-stat"><span class="hft-mono">${k}</span><b data-k="${c}">${v}</b><em>${s}</em></div>`)
    .join('') +
  '</div>' +
  `<div class="hft-card hft-work"><b>${svg('spark', 16)} Aku is working your recalls</b><div class="hft-bar"><i></i></div><span>Booked back in <b class="hft-wn">0 of 22</b></span></div>` +
  '<div class="hft-card hft-list"><div class="hft-lh hft-mono"><span>Patient</span><span>Status</span></div>' +
  RECALLS.map(
    ([n, s], i) =>
      `<div class="hft-row">${av(n)}<span class="hft-who"><b>${n}</b><em>${s}</em></span><span class="hft-swap">${pill('bad', 'Overdue', 'a')}${pill(i === 2 ? 'info' : 'good', i === 2 ? 'Reminded' : 'Booked', 'b')}</span></div>`,
  ).join('') +
  '</div>' +
  '<div class="hft-float"><i></i><div><b>22 reminders sent</b><span>Text · WhatsApp · email · letter</span></div></div>';

/* ---------- 4. phone tag: the AI front desk answers, you approve ---------- */
const INBOX = [
  ['Grace Ashworth', 'Hi! Are my new glasses ready yet?', '2m'],
  ['James Whitfield', 'Can I move my recall to next week?', '14m'],
  ['Freya Bell', 'Question about the NHS voucher', '1h'],
];
const desk =
  '<h2>AI Front Desk</h2><p class="hft-lead">Answers from the live record. You approve every reply.</p>' +
  '<div class="hft-card hft-inbox">' +
  INBOX.map(
    ([n, m, t], i) =>
      `<div class="hft-row${i === 0 ? ' sel' : ''}">${av(n)}<span class="hft-who"><b>${n}</b><em>${m}</em></span><span class="hft-time">${t}</span>${i === 0 ? pill('good', 'Replied', 'hft-replied') : ''}</div>`,
  ).join('') +
  '</div>' +
  `<div class="hft-card hft-chat"><div class="hft-ch">${av('Grace Ashworth')}<div><b>Grace Ashworth</b><span>WhatsApp · 2 min ago</span></div></div>` +
  '<div class="hft-bub">Hi! Are my new glasses ready yet? I can pop in after work.</div>' +
  '<div class="hft-typing"><span><i></i><i></i><i></i></span></div>' +
  `<div class="hft-draft"><span class="hft-mono hft-dl">${svg('spark', 13)} Drafted by Aku · order DO-38149</span>` +
  '<p>Hi Grace, good news! Your new glasses are ready to collect at Elmbrook. They’re already paid for, so just pop in.</p>' +
  `<div class="hft-dacts"><span class="hft-btn p hft-send">${svg('send', 14)} Send reply</span><span class="hft-btn o hft-edit">Edit</span><span class="hft-sent">${svg('check', 15)} Sent to Grace</span></div></div></div>`;

const app =
  '<div class="hft-app">' +
  '<aside class="hft-rail"><span class="hft-logo"><img class="l" src="/aku/aku-icon-colour.svg" alt="" width="30" height="25"><img class="d" src="/aku/aku-icon-reversed.svg" alt="" width="30" height="25"></span>' +
  '<i class="hft-ind"></i>' +
  NAV.map(k => `<span class="hft-nav">${svg(k, 20)}</span>`).join('') +
  '</aside>' +
  '<div class="hft-main">' +
  `<header class="hft-top"><span class="hft-crumbs">${CRUMBS.map(([a, b]) => `<span>${a} <i>/</i> <b>${b}</b></span>`).join('')}</span>` +
  `<span class="hft-sq">${svg('search', 17)}</span><span class="hft-site">Elmbrook ${svg('down', 14)}</span><span class="hft-me">TM</span></header>` +
  '<div class="hft-view">' +
  [dash, record, recalls, desk].map(s => `<section class="hft-scr">${s}</section>`).join('') +
  '</div></div></div>';

const html =
  // .hft-win: the area under the buttons that shows the iPad; .hft-cam: the camera
  '<div class="hft-win"><div class="hft-cam">' +
  '<div class="hft-shadow"></div><div class="hft-tilt"><div class="hft-rim"><i></i></div>' +
  '<div class="hft-device"><i class="hft-fcam"></i><div class="hft-glass">' +
  '<div class="hft-status"><b>10:24</b><span>Thu 3 Dec</span><em><i></i><i></i><i></i><u></u></em></div>' +
  app +
  '</div></div>' +
  // the iPad's edge between front and back: two filler plates for the rounded
  // corners and the metal side rails, only shown while it spins
  '<div class="hft-body"><i class="hft-plate"></i><i class="hft-plate"></i><i class="hft-side"></i><i class="hft-side"></i></div>' +
  // the back of the iPad, seen while it spins in
  '<div class="hft-back"><div class="hft-bcam"><i></i><b></b></div><img src="/aku/aku-icon-reversed.svg" alt="" width="392" height="328"></div>' +
  '<div class="hft-hand"><i class="hft-rip"></i><img src="/hero/hand.webp" alt="" width="1023" height="629" decoding="async"></div>' +
  '</div></div></div>';

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const out = (p: number) => 1 - Math.pow(1 - p, 3);
const inout = (p: number) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2);
const back = (p: number) => 1 + 2.7 * Math.pow(p - 1, 3) + 1.7 * Math.pow(p - 1, 2);
const seg = (t: number, t0: number, d: number, e = out) => e(clamp01((t - t0) / d));
const outQ = (p: number) => 1 - (1 - p) * (1 - p);
const money = (n: number) => '£' + Math.round(n).toLocaleString('en-GB');

// iPad motion (hero clock, seconds). The buttons finish arriving at about 5.45s.
const SPIN_AT = 5.45, SPIN_LEN = 2.2; // the spin-in; the app screens start once it lands (ENTER in hero-film.tsx)
const LEAN_AT = 11, LEAN_EVERY = 12, LEAN_DEG = 4; // the occasional lean to the side

/* Camera. A shot puts iPad point (x, y) at the middle of the visible area,
   at screen scale z (1 = one iPad pixel per CSS pixel), turned r degrees.
   Each screen has two shots: the first from the moment it starts, the
   second at `at` seconds in, where its animation happens. */
type Shot = { x: number; y: number; z: number; r: number };
type Box = { x: number; y: number; w: number; h: number };
const MOVE = 0.8; // seconds a camera move takes
const HAND_W = 230, TIP_X = 2.5, TIP_Y = 5.3; // the hand image, and where its fingertip is

export function createTablet(box: HTMLElement) {
  box.innerHTML = html;
  const $$ = (s: string, r: ParentNode = box) => [...r.querySelectorAll<HTMLElement>(s)];
  const $ = (s: string, r: ParentNode = box) => r.querySelector<HTMLElement>(s)!;
  const tilt = $('.hft-tilt'), shadow = $('.hft-shadow'), rim = $('.hft-rim i');
  const front = [$('.hft-device'), $('.hft-rim')], backFace = $('.hft-back'), body = $('.hft-body');
  const screens = $$('.hft-scr'), crumbs = $$('.hft-crumbs > span'), navs = $$('.hft-nav'), ind = $('.hft-ind');
  const [s1, s2, s3, s4] = screens;
  const setO = (el: HTMLElement, v: string) => {
    if (el.style.opacity !== v) el.style.opacity = v;
  };
  const set = (el: HTMLElement, o: number, tf = '') => {
    setO(el, String(Math.round(o * 1000) / 1000));
    if (el.style.transform !== tf) el.style.transform = tf;
  };
  const text = (el: HTMLElement, v: string) => {
    if (el.textContent !== v) el.textContent = v;
  };
  const swap = (el: HTMLElement, on: boolean) => el.classList.toggle('on', on);
  const press = (el: HTMLElement, t: number, at: number) => {
    const p = t > at && t < at + 0.35 ? Math.sin(((t - at) / 0.35) * Math.PI) : 0;
    el.style.transform = p ? `scale(${1 - 0.07 * p})` : '';
    el.classList.toggle('hft-pressed', p > 0.2);
  };
  // 1. dashboard
  const tiles = $$('.hft-tile', s1), takings = $('.hft-takings', s1), big = $('.hft-big', s1), spark = $('.hft-spark path', s1);
  const queue = $('.hft-queue', s1), qRows = $$('.hft-row', s1), qn = $('.hft-qn', s1), qBadge = $('.hft-qbadge', s1);
  // 2. record
  const pt = $('.hft-pt', s2), sums = $$('.hft-si', s2), exam = $('.hft-exam', s2), exCard = $('.hft-ex', s2);
  const exVals = $$('.hft-ev', s2), exState = $('.hft-swap', s2), toast = $('.hft-toast', s2);
  // 3. recalls
  const stats = $$('.hft-stat', s3), stat = (k: string) => $(`[data-k="${k}"]`, s3), work = $('.hft-work', s3);
  const bar = $('.hft-bar i', s3), wn = $('.hft-wn', s3), rRows = $$('.hft-row', s3), float = $('.hft-float', s3);
  // 4. AI front desk
  const iRows = $$('.hft-inbox .hft-row', s4), replied = $('.hft-replied', s4), chat = $('.hft-chat', s4), bub = $('.hft-bub', s4);
  const typing = $('.hft-typing', s4), draft = $('.hft-draft', s4), send = $('.hft-send', s4), edit = $('.hft-edit', s4), sent = $('.hft-sent', s4);
  let flat = false;

  // camera
  const win = $('.hft-win'), cam = $('.hft-cam'), device = $('.hft-device');
  const hand = $('.hft-hand'), rip = $('.hft-rip');
  let view = { w: 520, h: 744, s: 1 }; // visible area (iPad units) and the box's scale
  let shots: { a: Shot; b: Shot; at: number }[] | null = null;
  let taps: [Box, Box] | null = null; // the eye exam button, the send button
  /** where an element sits on the iPad, ignoring the animations' transforms */
  const at = (el: HTMLElement): Box => {
    let x = 0, y = 0;
    for (let e: HTMLElement | null = el; e && e !== device; e = e.offsetParent as HTMLElement | null) {
      x += e.offsetLeft;
      y += e.offsetTop;
    }
    return { x, y, w: el.offsetWidth, h: el.offsetHeight };
  };
  const build = () => {
    // vw, vh: how much of the iPad shows at screen scale z
    const vw = (z: number) => (view.w * view.s) / z, vh = (z: number) => (view.h * view.s) / z;
    const mid = (b: Box) => [b.x + b.w / 2, b.y + b.h / 2];
    const Q = at(queue), P = at(pt), X = at(exCard), E = at(exam), Ts = at(toast);
    const S = at($('.hft-stats', s3)), Wk = at(work), L = at($('.hft-list', s3)), F = at(float);
    const In = at($('.hft-inbox', s4)), D = at(draft), Sd = at(send);
    const [ex] = mid(E), [xx] = mid(X), [dx, dy] = mid(D);
    shots = [
      {
        // the top left corner: bezel, sidebar, greeting and tiles; then down to the live queue
        a: { x: -12 + vw(1.28) / 2, y: -12 + vh(1.28) / 2, z: 1.28, r: -3 },
        b: { x: Q.x - 26 + vw(1.22) / 2, y: Q.y + Q.h / 2 - 20, z: 1.22, r: -2 },
        at: 1.0,
      },
      {
        // close on the patient and the eye exam button; then the exam filling in and the toast
        a: { x: ex, y: P.y + P.h / 2 + 6, z: 1.5, r: 1.5 },
        b: { x: xx, y: (X.y + Ts.y + Ts.h) / 2, z: 1.25, r: -1.5 },
        at: 1.0,
      },
      {
        // tilted: the counts and the progress bar; then the list and the "22 reminders sent" card
        a: { x: S.x - 18 + vw(1.32) / 2, y: (S.y + Wk.y + Wk.h) / 2, z: 1.32, r: 4 },
        b: { x: F.x + F.w + 24 - vw(1.3) / 2, y: (L.y + F.y + F.h) / 2 + 10, z: 1.3, r: 3 },
        at: 0.75,
      },
      {
        // the inbox; then the drafted reply and its send button
        a: { x: In.x - 22 + vw(1.3) / 2, y: In.y + In.h / 2 + 40, z: 1.3, r: -3 },
        b: { x: dx, y: dy, z: 1.38, r: -1.5 },
        at: 1.25,
      },
    ];
    taps = [E, Sd];
  };
  // the whole iPad, as it lands: unzoomed, at the top of the box
  const whole = (): Shot => ({ x: 260, y: 372, z: view.s, r: 0 });
  const mix = (p: Shot, q: Shot, k: number): Shot =>
    k <= 0 ? p : k >= 1 ? q : { x: p.x + (q.x - p.x) * k, y: p.y + (q.y - p.y) * k, z: p.z + (q.z - p.z) * k, r: p.r + (q.r - p.r) * k };
  let camT = '';
  const aim = (c: Shot, landing: number) => {
    // c.z is the screen scale; the box is already scaled by view.s
    const z = Math.round((c.z / view.s) * 1000) / 1000, r = Math.round(c.r * 100) / 100;
    // the whole iPad sits at the top of the box; a zoomed shot centres in the visible area
    const cy = 372 + (view.h / 2 - 372) * landing;
    const tf = `translate(260px, ${Math.round(cy)}px) rotate(${r}deg) scale(${z}) translate(${-Math.round(c.x)}px, ${-Math.round(c.y)}px)`;
    if (tf !== camT) cam.style.transform = camT = tf;
  };
  /** the hand comes in from the bottom right, taps (b) at `tap` seconds, and leaves */
  const tapAt = (t: number, b: Box | undefined, tap: number) => {
    const inP = seg(t, tap - 0.6, 0.55), outP = seg(t, tap + 0.35, 0.55, inout);
    const on = b && inP > 0 && outP < 1;
    setO(hand, on ? String(Math.min(clamp01(inP * 3), 1 - outP)) : '0');
    if (!on || !b) {
      setO(rip, '0');
      return false;
    }
    const dip = t > tap - 0.08 && t < tap + 0.22 ? Math.sin(((t - tap + 0.08) / 0.3) * Math.PI) : 0;
    const ox = (1 - inP) * 240 + outP * 260, oy = (1 - inP) * 200 + outP * 240;
    hand.style.transform = `translate(${Math.round(b.x + b.w / 2 - TIP_X + ox)}px, ${Math.round(b.y + b.h / 2 - TIP_Y + oy)}px) scale(${1 - 0.06 * dip})`;
    const rp = clamp01((t - tap) / 0.5);
    setO(rip, t >= tap && rp < 1 ? String(0.9 * (1 - rp)) : '0');
    rip.style.transform = `scale(${0.4 + 1.2 * rp})`;
    return true;
  };

  /** T: hero clock. scr: which screen (0-3). since: seconds since it started. prev: the screen before it. */
  const apply = (T: number, scr: number, since: number, prev: number) => {
    // Entrance: as the buttons land, the iPad rises while spinning from its
    // back, one and a half turns, and lands on its screen. It is never scaled,
    // so its text is drawn once at the size it is seen.
    const p = clamp01((T - SPIN_AT) / SPIN_LEN);
    const spin = -540 * (1 - outQ(p));
    const rise = seg(T, SPIN_AT, SPIN_LEN, back);
    const landed = seg(T, SPIN_AT + SPIN_LEN, 0.6);
    // Then, every so often, a gentle lean to the side and back upright.
    const w = T - LEAN_AT, lp = w >= 0 ? w % LEAN_EVERY : -1;
    let lean = 0;
    if (lp >= 0 && lp < 0.4) lean = -LEAN_DEG * out(lp / 0.4);
    else if (lp >= 0.4 && lp < 1.5) {
      const q = (lp - 0.4) / 1.1;
      lean = -LEAN_DEG * Math.exp(-4 * q) * Math.cos(q * Math.PI * 1.5);
    }
    const bob = Math.round(6 * Math.sin(T * 1.1) * landed) / 2; // whole or half pixels keep the text sharp
    setO(tilt, T >= SPIN_AT ? '1' : '0');
    // Once it has landed it lies flat (2D): the browser then draws its text at
    // full sharpness instead of as a 3D layer.
    const nowFlat = p >= 1;
    if (nowFlat !== flat) {
      flat = nowFlat;
      tilt.classList.toggle('is-flat', flat);
    }
    tilt.style.transform = flat
      ? `translateY(${bob}px)${lean ? ` rotate(${lean}deg)` : ''}`
      : `translateY(${(1 - rise) * 300}px) rotateY(${spin}deg)`;
    // Show only the face turned towards the viewer (backface-visibility alone
    // lets the screen's own layers show through the back on phones).
    const faceO = String(seg(T, SPIN_AT, 0.2));
    const facing = Math.cos((spin * Math.PI) / 180) >= 0;
    front.forEach(f => setO(f, facing ? faceO : '0'));
    setO(backFace, facing ? '0' : faceO);
    const spinning = p < 1 ? 'visible' : 'hidden';
    if (body.style.visibility !== spinning) body.style.visibility = spinning;
    setO(shadow, String(Math.round(out(p) * (0.85 + 0.15 * Math.sin(T * 1.1)) * 100) / 100));
    rim.style.transform = `rotate(${Math.round(T * 40)}deg)`;

    // Screen change: the old screen fades away first, then the new one rises
    // into place (so their text never overlaps), and the sidebar highlight
    // and the breadcrumb follow.
    const gone = seg(since, 0, 0.2), sw = seg(since, 0.12, 0.4);
    screens.forEach((s, i) => {
      const showing = i === scr || (i === prev && gone < 1);
      if (i === scr) set(s, prev < 0 ? 1 : sw, prev < 0 || sw >= 1 ? '' : `translateY(${Math.round((1 - sw) * 18)}px)`);
      else if (i === prev) set(s, 1 - gone);
      const v = showing ? 'visible' : 'hidden';
      if (s.style.visibility !== v) s.style.visibility = v;
    });
    crumbs.forEach((c, i) => setO(c, String(i === scr ? (prev < 0 ? 1 : sw) : i === prev ? 1 - gone : 0)));
    const from = NAV_Y(NAV_OF[prev < 0 ? scr : prev]), to = NAV_Y(NAV_OF[scr]);
    ind.style.transform = `translateY(${Math.round(from + (to - from) * seg(since, 0, 0.45, inout))}px)`;
    navs.forEach((n, i) => n.classList.toggle('on', i === NAV_OF[scr] && (prev < 0 || sw > 0.5)));

    // Camera: from where the last screen left it (or the whole iPad, as it
    // lands) to this screen's first shot, then on to its second.
    if (!shots) build();
    const sh = shots!;
    const last = prev < 0 ? whole() : sh[prev].b;
    const k1 = seg(since, 0, MOVE, inout), k2 = seg(since, sh[scr].at, MOVE, inout);
    const c = mix(mix(last, sh[scr].a, k1), sh[scr].b, k2);
    aim(c, prev < 0 ? k1 : 1);

    const t = since;
    // the hand: the eye exam button (record), the send button (front desk)
    if (!(scr === 1 && tapAt(t, taps?.[0], 0.6)) && !(scr === 3 && tapAt(t, taps?.[1], 2.2))) tapAt(-9, undefined, 0);
    if (scr === 0) {
      tiles.forEach((el, i) => {
        const o = seg(t, 0.1 + i * 0.08, 0.4);
        set(el, o, o < 1 ? `translateY(${Math.round((1 - o) * 14)}px)` : '');
      });
      const k = seg(t, 0.35, 0.45);
      set(takings, k, k < 1 ? `translateY(${Math.round((1 - k) * 14)}px)` : '');
      text(big, money(2860 + 622 * seg(t, 0.5, 1.5)));
      spark.style.strokeDashoffset = String(1 - seg(t, 0.5, 1.3));
      const q = seg(t, 0.5, 0.45);
      set(queue, q, q < 1 ? `translateY(${Math.round((1 - q) * 14)}px)` : '');
      // a walk-in arrives: a new row slides into the live queue
      const n = seg(t, 1.3, 0.5, back);
      set(qRows[2], clamp01(n * 2), n < 1 ? `translateX(${Math.round((1 - n) * 60)}px)` : '');
      const arrived = t > 1.45;
      text(qn, arrived ? '3' : '2');
      text(qBadge, arrived ? '4' : '3');
      const pop = arrived && t < 1.8 ? Math.sin(((t - 1.45) / 0.35) * Math.PI) : 0;
      qBadge.style.transform = pop ? `scale(${1 + 0.25 * pop})` : '';
    } else if (scr === 1) {
      const c = seg(t, 0.1, 0.45);
      set(pt, c, c < 1 ? `translateY(${Math.round((1 - c) * 14)}px)` : '');
      sums.forEach((el, i) => set(el, seg(t, 0.25 + i * 0.07, 0.4)));
      set(exCard, seg(t, 0.45, 0.4));
      press(exam, t, 0.6);
      // the exam fills itself in, value by value
      exVals.forEach((v, i) => set(v, seg(t, 0.9 + i * 0.13, 0.3)));
      swap(exState, t > 1.9);
      const ts = seg(t, 1.95, 0.45, back);
      set(toast, clamp01(ts * 2), ts < 1 ? `translateY(${Math.round((1 - ts) * 40)}px)` : '');
    } else if (scr === 2) {
      stats.forEach((el, i) => {
        const o = seg(t, 0.1 + i * 0.08, 0.4);
        set(el, o, o < 1 ? `translateY(${Math.round((1 - o) * 12)}px)` : '');
      });
      set(work, seg(t, 0.3, 0.4));
      const k = seg(t, 0.6, 1.2), b = seg(t, 1.0, 1.7);
      text(stat('sent'), String(Math.round(22 * k)));
      text(stat('booked'), String(Math.round(14 * b)));
      bar.style.transform = `scaleX(${((14 * b) / 22).toFixed(3)})`;
      text(wn, `${Math.round(14 * b)} of 22`);
      rRows.forEach((r, i) => {
        set(r, seg(t, 0.4 + i * 0.08, 0.35));
        swap($('.hft-swap', r), t > 1.2 + i * 0.35);
      });
      const f = seg(t, 0.8, 0.5, back);
      set(float, clamp01(f * 2), f < 1 ? `translateX(${Math.round((1 - f) * 120)}px)` : '');
    } else {
      iRows.forEach((r, i) => set(r, seg(t, 0.1 + i * 0.08, 0.35)));
      set(chat, seg(t, 0.25, 0.4));
      set(bub, seg(t, 0.45, 0.35));
      setO(typing, t > 0.8 && t < 1.4 ? '1' : '0');
      const d = seg(t, 1.4, 0.45, back);
      set(draft, clamp01(d * 2), d < 1 ? `translateY(${Math.round((1 - d) * 16)}px)` : '');
      press(send, t, 2.2);
      const done = t > 2.5;
      setO(send, done ? '0' : '1');
      setO(edit, done ? '0' : '1');
      setO(sent, done ? '1' : '0');
      setO(replied, done ? '1' : '0');
    }
  };

  return {
    apply,
    /** vw, vh: the visible part of the hero in the box's units; s: the box's scale */
    layout(vw: number, vh: number, s: number) {
      view = { w: vw, h: vh, s };
      // the window spans the screen's width from just above the iPad to the hero's bottom
      const top = 24;
      win.style.cssText = `left:${Math.round(260 - vw / 2)}px;top:${-top}px;width:${Math.ceil(vw)}px;height:${Math.ceil(vh + top)}px`;
      cam.style.left = `${Math.round(vw / 2 - 260)}px`;
      cam.style.top = `${top}px`;
      shots = null;
      camT = '';
    },
    destroy() {
      box.innerHTML = '';
    },
  };
}
