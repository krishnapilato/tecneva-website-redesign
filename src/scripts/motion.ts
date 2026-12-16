// The only Lenis + GSAP setup on the site. Every act names the state the map should be in while it is read;
// scroll blends from one act's state to the next, so the world never cuts and never stands still.
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { createWorld, SECTORS, type WorldState } from './world';

gsap.registerPlugin(ScrollTrigger);

const $ = <T extends Element = HTMLElement>(s: string) => document.querySelector<T>(s);
const $$ = <T extends Element = HTMLElement>(s: string) => [...document.querySelectorAll<T>(s)];
const clamp = (v: number) => Math.min(1, Math.max(0, v));
const band = (v: number, a: number, b: number) => clamp((v - a) / (b - a));
const smooth = (t: number) => t * t * (3 - 2 * t);
const root = document.documentElement;

// shortcut: motion preference is read once at load; a visitor who flips it mid-visit gets the new mode on reload.
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;

const canvas = $<HTMLCanvasElement>('[data-world="back"]');
const world = canvas
  ? createWorld({
      canvas,
      labels: $('[data-world="labels"]'),
      pointer: finePointer && !calm,
      ambient: !calm,
      logoSrc: $<HTMLImageElement>('.bar-logo img')?.src,
    })
  : null;
const grid = $('.world-grid');

// The map's state while each act is read. Between acts the state is blended by scroll.
type ActState = Pick<WorldState, 'focus' | 'tilt' | 'dim' | 'flow' | 'toMilano' | 'toTorino' | 'toValley'>;
const ACTS: [string, ActState][] = [
  // Welcome: the whole country, laid back, traffic starting.
  ['#benvenuto', { focus: 0, tilt: 0.55, dim: 0.7, flow: 0.35, toMilano: 0, toTorino: 0, toValley: 0 }],
  // About: down to Novara; the route to where the partners' experience began.
  ['#chi-siamo', { focus: 1, tilt: 0.62, dim: 0.75, flow: 0.2, toMilano: 0, toTorino: 0, toValley: 1 }],
  // Promises: the quiet before the peak, light and traffic almost gone.
  ['#missione', { focus: 0.35, tilt: 0.5, dim: 0.28, flow: 0.04, toMilano: 0, toTorino: 0, toValley: 0 }],
  // Services, the peak: the whole map again, flatter, so every web reads.
  ['#servizi', { focus: 0, tilt: 0.34, dim: 0.5, flow: 0.2, toMilano: 0, toTorino: 0, toValley: 0 }],
  // Isarflow: the lit network carries heavy traffic, the flows the product reads.
  ['#prodotti', { focus: 0, tilt: 0.46, dim: 0.55, flow: 1, toMilano: 0, toTorino: 0, toValley: 0 }],
  // Careers: routes to the cities of the open positions.
  ['#lavora-con-noi', { focus: 0, tilt: 0.42, dim: 0.5, flow: 0.5, toMilano: 1, toTorino: 1, toValley: 0 }],
  // Contact, the close: everything connected to Novara, traffic at rest.
  ['#contatti', { focus: 0, tilt: 0.22, dim: 0.65, flow: 0, toMilano: 1, toTorino: 1, toValley: 1 }],
];
const KEYS = Object.keys(ACTS[0][1]) as (keyof ActState)[];
let lastService = -2; // the services row last marked active

setupRail();
setupServices();

const mm = gsap.matchMedia();

// Reduced motion: no smooth scroll, no pinning, no opening. The map is drawn once, complete: every web lit, every route drawn.
mm.add('(prefers-reduced-motion: reduce)', () => {
  root.classList.remove('intro');
  world?.set({ ...ACTS[ACTS.length - 1][1], tilt: 0.4, lit: SECTORS + 1, logo: 0, mark: 0, dots: 1, hub: 1 });
  $('.services-panel')?.classList.add('is-done');
});

mm.add('(prefers-reduced-motion: no-preference)', () => {
  const lenis = new Lenis({ anchors: true, lerp: 0.09 });
  lenis.on('scroll', ScrollTrigger.update);
  const tick = (time: number) => lenis.raf(time * 1000);
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);

  const enter = ACTS.map(() => 0); // how far each act has taken over, 0..1
  let lit = 0;
  // The opening, tweened on its own: wordmark, tint, points, Novara, and the map lying back.
  const o = { logo: 0, mark: 0, tint: 1, dots: 1, hub: 1, lay: 1 };
  const narrow = () => innerWidth < 900;

  const apply = () => {
    if (!world) return;
    const s = { ...ACTS[0][1] };
    for (let i = 1; i < ACTS.length; i++) {
      const t = smooth(enter[i]);
      if (t <= 0) continue;
      for (const k of KEYS) s[k] += (ACTS[i][1][k] - s[k]) * t;
    }
    world.set({
      ...s,
      tilt: s.tilt * o.lay * (narrow() ? 0.7 : 1),
      flow: s.flow * (1 - o.logo),
      lit,
      logo: o.logo, mark: o.mark, tint: o.tint, dots: o.dots, hub: o.hub,
    });
    if (grid) {
      grid.style.setProperty('--cam', s.focus.toFixed(4));
      grid.style.opacity = String(0.35 * (1 - o.logo)); // no grid while the wordmark is on screen
    }
  };

  // Each act takes over as it rises from the lower part of the screen to the upper third.
  ACTS.forEach(([sel], i) => {
    if (!i) return;
    ScrollTrigger.create({
      trigger: sel, start: 'top 85%', end: 'top 30%',
      onUpdate: (st) => { enter[i] = st.progress; apply(); },
      onRefresh: (st) => { enter[i] = st.progress; apply(); },
    });
  });

  // The peak: across the pinned services act each service lights its web; past the last, the whole network flashes once.
  ScrollTrigger.create({
    trigger: '.services-track', start: 'top top', end: 'bottom bottom',
    onUpdate: (st) => setLit(st.progress),
    onRefresh: (st) => setLit(st.progress),
  });
  function setLit(p: number) {
    lit = band(p, 0.04, 0.84) * SECTORS + band(p, 0.86, 0.97);
    markService(lit);
    apply();
  }

  // Opening: the Tecneva wordmark in its orange turns the grey of the points, breaks into them, they settle into Italy,
  // and Italy lies back into perspective as the claim arrives. Only from the top of the page; a reload deep in the
  // page or a link to a section goes straight to the content.
  const reveal = () => {
    gsap.from('.hero-copy > *', { opacity: 0, y: 24, duration: 1, ease: 'power3.out', stagger: 0.1 });
    gsap.from('.bar > *', { opacity: 0, y: -8, duration: 0.8, ease: 'power3.out', stagger: 0.08, delay: 0.2 });
    gsap.from('.rail', { opacity: 0, duration: 0.8, ease: 'power2.out', delay: 0.4 });
    gsap.from('.hero-haze', { opacity: 0, duration: 1.2, ease: 'power1.out' });
    root.classList.remove('intro');
  };
  const playing = root.classList.contains('intro') && scrollY < 4 && !!world;
  if (playing) {
    scrollTo(0, 0);
    lenis.stop();
    Object.assign(o, { logo: 1, mark: 0, tint: 0, dots: 0, hub: 0, lay: 0 });
    apply();
    const finish = () => { Object.assign(o, { logo: 0, mark: 0, tint: 1, dots: 1, hub: 1, lay: 1 }); apply(); reveal(); lenis.start(); };
    world!.ready.then(() => {
      const tl = gsap.timeline({ onUpdate: apply, onComplete: () => lenis.start() });
      tl.to(o, { mark: 1, duration: 0.7, ease: 'power2.out' }, 0.15)
        .to(o, { tint: 1, duration: 0.6, ease: 'power1.inOut' }, '+=0.35')
        .to(o, { mark: 0, dots: 1, duration: 0.55, ease: 'power1.inOut' }, '+=0.05')
        .to(o, { logo: 0, duration: 2, ease: 'power2.inOut' }, '-=0.15')
        .to(o, { hub: 1, duration: 0.7, ease: 'power2.out' }, '-=0.35')
        .to(o, { lay: 1, duration: 1.6, ease: 'power2.inOut' }, '-=0.45')
        .add(reveal, '-=1.3');
      // Anyone who tries to scroll or press a key is in a hurry: the opening plays out four times faster.
      const hurry = () => tl.timeScale(4);
      for (const ev of ['wheel', 'touchstart', 'keydown', 'pointerdown']) addEventListener(ev, hurry, { once: true, passive: true });
    }, finish);
  } else {
    root.classList.remove('intro');
    apply();
  }

  // 1. Hero: the claim steps back as the camera starts down towards Novara.
  gsap.timeline({ scrollTrigger: { trigger: '#benvenuto', start: 'top top', end: 'bottom bottom', scrub: 0.6 } })
    .to('.hero-copy', { scale: 0.94, y: -48, opacity: 0, ease: 'power1.in', duration: 0.4 }, 0.5)
    .to({}, { duration: 0.1 });

  // 2. About: the names of where it started pass laterally behind the panel.
  gsap.to('.pan-track', { xPercent: -55, ease: 'none', scrollTrigger: { trigger: '#chi-siamo', start: 'top bottom', end: 'bottom top', scrub: 0.8 } });

  // 3. Promises: each one is wiped on, the way you would underline a commitment.
  $$('.promises .wipe').forEach((el) => {
    gsap.fromTo(el, { clipPath: 'inset(0% 100% 0% 0%)' }, {
      clipPath: 'inset(0% 0% 0% 0%)', ease: 'none',
      scrollTrigger: { trigger: el, start: 'top 85%', end: 'top 50%', scrub: 0.6 },
    });
  });

  // 5. Isarflow: the schematic is drawn as you read it.
  gsap.fromTo('.diagram [data-draw]', { strokeDashoffset: 1 }, {
    strokeDashoffset: 0, ease: 'none', stagger: 0.06,
    scrollTrigger: { trigger: '.diagram', start: 'top 85%', end: 'bottom 55%', scrub: 0.6 },
  });

  // Generic reveal, opacity and transform only; content stays in the accessibility tree.
  gsap.set('[data-reveal]', { opacity: 0 });
  ScrollTrigger.batch('[data-reveal]', {
    start: 'top 90%',
    once: true,
    onEnter: (els) => gsap.fromTo(els, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out', stagger: 0.07, overwrite: true }),
  });

  // The glass catches light from where the pointer is, as the system glass does when the phone moves.
  const glassHosts = $$('.bar, .rail');
  let glassFrame = 0, gx = 0.5;
  const onPointer = (e: PointerEvent) => {
    gx = e.clientX / innerWidth;
    if (!glassFrame) glassFrame = requestAnimationFrame(() => {
      glassFrame = 0;
      glassHosts.forEach((el) => el.style.setProperty('--glass-angle', `${(100 + gx * 80).toFixed(1)}deg`));
    });
  };
  if (finePointer) addEventListener('pointermove', onPointer, { passive: true });

  document.fonts?.ready.then(() => ScrollTrigger.refresh());

  return () => {
    gsap.ticker.remove(tick);
    removeEventListener('pointermove', onPointer);
    lenis.destroy();
  };
});

// Services list: the service whose web is lighting is the active row; the ones already lit stay half-lit;
// once every web is lit the closing line arrives.
function markService(lit: number) {
  const panel = $('.services-panel');
  const rows = $$('[data-service]');
  const active = lit >= SECTORS ? SECTORS : Math.floor(lit);
  if (!panel || active === lastService) return;
  lastService = active;
  rows.forEach((li, k) => {
    li.classList.toggle('is-active', k === active);
    li.classList.toggle('is-past', k < active);
  });
  panel.classList.toggle('is-done', active >= SECTORS);
}
function setupServices() {
  if (!calm) markService(0);
}

// Station rail: marks where the reader is, fills continuously, and lets them jump to any station.
function setupRail() {
  const links = $$<HTMLAnchorElement>('[data-rail]');
  const rail = $('.rail');
  if (!links.length || !rail) return;
  const sections = $$('[data-station]');
  const last = links.length - 1;
  let current = -1, hide = 0;

  const mark = (i: number) => {
    if (i === current) return;
    current = i;
    links.forEach((a, k) => {
      a.classList.toggle('is-past', k < i);
      if (k === i) a.setAttribute('aria-current', 'location');
      else a.removeAttribute('aria-current');
    });
    // The name steps back after a moment so it never sits on the copy for long.
    rail.classList.add('is-telling');
    clearTimeout(hide);
    hide = window.setTimeout(() => rail.classList.remove('is-telling'), 1800);
  };
  const fill = (v: number) => rail.style.setProperty('--rail', clamp(v / last).toFixed(4));

  sections.forEach((section, i) => {
    ScrollTrigger.create({
      trigger: section, start: 'top 55%', end: 'bottom 55%',
      onToggle: (st) => st.isActive && mark(i),
      onUpdate: (st) => st.isActive && fill(i + st.progress),
      onRefresh: (st) => st.isActive && fill(i + st.progress),
    });
  });
  mark(0);
}
