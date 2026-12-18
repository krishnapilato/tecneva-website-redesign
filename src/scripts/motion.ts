import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { createWorld } from './world';

gsap.registerPlugin(ScrollTrigger);

const $ = <T extends Element = HTMLElement>(s: string) =>
  document.querySelector<T>(s);
const $$ = <T extends Element = HTMLElement>(s: string) => [
  ...document.querySelectorAll<T>(s),
];
const clamp = (v: number) => Math.min(1, Math.max(0, v));
const band = (v: number, a: number, b: number) => clamp((v - a) / (b - a));
const smooth = (t: number) => t * t * (3 - 2 * t);
const root = document.documentElement;

const acts = $$('[data-station]');
const stages = $$('.act .stage');
const copies = $$('.copy');
const services = $$('[data-service]');
const rail = $('.rail')!;
const links = $$('[data-rail]');
const finale = $('.finale')!;
const signoff = $('.signoff')!;
const canvas = $<HTMLCanvasElement>('[data-world="back"]')!;

gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const abort = new AbortController();
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    root.classList.remove('intro', 'motion');
    return;
  }
  const world = createWorld({
    ctx,
    labels: $<HTMLElement>('[data-world="labels"]'),
    pointer: finePointer,
    logoSrc: $<HTMLImageElement>('.bar-logo img')?.src,
    layers: services.length,
    signal: abort.signal,
  });
  let nativeTouch = false;
  const lenis = new Lenis({
    anchors: true,
    syncTouch: true,
    virtualScroll: ({ event }) => {
      if (!('touches' in event)) return true;
      // Leave the entire pinch to the browser, including both touchend events.
      if (event.type === 'touchstart')
        nativeTouch =
          event.touches.length > 1 || (window.visualViewport?.scale ?? 1) > 1;
      return !nativeTouch;
    },
    lerp: 0.065,
    wheelMultiplier: 0.85,
  });
  // Lenis scrolls to in-page links but lets the browser write the hash too, and a hash in the URL skips the opening
  // on every reload. Keep the URL clean; the skip link keeps its default so it still moves focus.
  addEventListener(
    'click',
    (e) => {
      if ((e.target as Element).closest?.('a[href^="#"]:not(.skip)'))
        e.preventDefault();
    },
    { signal: abort.signal },
  );
  // While a sheet is open it scrolls itself (data-lenis-prevent); the scene behind it holds still.
  $$('.sheet').forEach((sheet) =>
    sheet.addEventListener(
      'beforetoggle',
      (e) => {
        if ((e as ToggleEvent).newState === 'open') lenis.stop();
        else lenis.start();
      },
      { signal: abort.signal },
    ),
  );
  lenis.on('scroll', ScrollTrigger.update);
  const tick = (time: number) => lenis.raf(time * 1000);
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);

  const o = { logo: 0, mark: 0, tint: 1, dots: 1, hub: 1, lay: 1 };
  let opening: gsap.core.Timeline | undefined;
  let scene = 0,
    service = 0,
    end = 0;
  let stops: number[] = [],
    spill: number[] = [],
    cross = 1,
    bottom = 1;
  let logoReady = false;
  const serviceIndex = acts.findIndex((el) => el.id === 'servizi');
  const contactIndex = acts.findIndex((el) => el.id === 'contatti');
  const revealContacts = gsap.from('.doors li, .contact .more', {
    paused: true,
    y: 12,
    opacity: 0,
    duration: 0.7,
    stagger: 0.1,
    ease: 'power1.out',
  });
  world.ready.then(
    () => {
      logoReady = true;
      apply();
    },
    () => {},
  );

  function apply() {
    if (abort.signal.aborted) return;
    const close = logoReady ? end : 0;
    const logo = Math.max(o.logo, band(close, 0.06, 0.72));
    const mark = smooth(band(close, 0.68, 0.87));
    world.set({
      ...o,
      scene,
      service,
      logo,
      mark: Math.max(mark, o.mark),
      dots: o.dots * (1 - mark),
      tint: o.tint * (1 - smooth(band(close, 0.81, 0.97))),
    });
  }

  // Read geometry on refresh only. The CSS negative margin places each anchor at the end of its transition.
  function measure() {
    stops = [...acts, finale].map((el) => el.offsetTop);
    cross = -parseFloat(getComputedStyle(acts[1]).scrollMarginTop);
    const frame = parseFloat(getComputedStyle(stages[0]).minHeight);
    spill = stages.map((stage) => Math.max(0, stage.offsetHeight - frame));
    acts.forEach((act, i) => act.style.setProperty('--spill', `${spill[i]}px`));
    bottom = ScrollTrigger.maxScroll(window);
    if (import.meta.env.DEV) {
      console.assert(
        cross > 0 &&
          stops.every((y, i) => i < 2 || y - stops[i - 1] >= cross) &&
          bottom > stops.at(-1)! + cross,
        'Each scene needs room to settle before the next transition',
      );
    }
    render();
  }

  function render() {
    const y = window.scrollY;
    scene = 0;
    for (let i = 1; i < stops.length; i++)
      scene += smooth(band(y, stops[i], stops[i] + cross));
    end = band(y, stops.at(-1)! + cross, bottom);
    root.classList.toggle('closing', scene > acts.length - 0.2);
    const station = Math.min(acts.length - 1, Math.round(scene));
    rail.style.setProperty('--rail', String(clamp(scene / (acts.length - 1))));
    links.forEach((a, i) => {
      if (i === station) a.setAttribute('aria-current', 'location');
      else a.removeAttribute('aria-current');
    });
    copies.forEach((el, i) => {
      const d = i - scene;
      // Only a scene taller than the viewport needs to travel during its hold.
      const travel = Math.max(0, spill[i] - Math.max(0, stops[i + 1] - y));
      const opacity = 1 - smooth(band(Math.abs(d), 0.04, 0.4));
      el.style.opacity = String(opacity);
      el.style.transform = `translateY(${d * 30 - travel}px)`;
      el.inert = opacity < 0.1;
    });

    revealContacts.progress(band(scene, contactIndex - 0.36, contactIndex));
    const progress =
      band(y, stops[serviceIndex] + cross, stops[serviceIndex + 1]) *
      services.length;
    service = Math.min(services.length - 1, Math.floor(progress));
    services.forEach((row, i) => {
      row.classList.toggle('active', i === service);
      buttons[i].setAttribute('aria-pressed', String(i === service));
    });
    signoff.style.opacity = String(smooth(band(end, 0.84, 0.98)));
    signoff.inert = end < 0.87;
    apply();
  }
  const buttons = services.map((row, i) => {
    const title = row.querySelector('h3')!;
    const button = document.createElement('button');
    button.textContent = title.textContent;
    title.replaceChildren(button);
    button.onclick = () => {
      const start = stops[serviceIndex] + cross;
      const span = stops[serviceIndex + 1] - start;
      lenis.scrollTo(start + (span * (i + 0.5)) / services.length);
    };
    return button;
  });
  measure();
  ScrollTrigger.create({
    start: 0,
    end: 'max',
    onRefresh: measure,
    onUpdate: render,
  });
  const observer = new ResizeObserver(() => ScrollTrigger.refresh());
  observer.observe(document.querySelector('main')!);

  const reveal = () => {
    root.classList.remove('intro');
    // power4.out is the curve of --ease-out in global.css.
    gsap.from('.hero-copy > *', {
      opacity: 0,
      y: 12,
      duration: 0.5,
      ease: 'power4.out',
      stagger: 0.05,
    });
    // Explicit end value: the rail carries a CSS opacity transition, so a from() tween would read a mid-transition
    // value as its target and freeze there. clearProps hands control back to the CSS.
    gsap.fromTo(
      '.bar, .rail',
      { opacity: 0 },
      {
        opacity: 1,
        duration: 0.5,
        ease: 'power4.out',
        clearProps: 'opacity',
      },
    );
  };
  // A section the visitor linked to (Base.astro took it out of the URL) is reached once the opening is over.
  const arrive = () => {
    const target =
      root.dataset.target && document.getElementById(root.dataset.target);
    delete root.dataset.target;
    lenis.start();
    if (target) lenis.scrollTo(target);
  };
  const playing = root.classList.contains('intro');
  if (playing) {
    scrollTo(0, 0);
    lenis.stop();
    Object.assign(o, { logo: 1, mark: 0, tint: 0, dots: 0, hub: 0, lay: 0 });
    apply();
    const finish = () => {
      Object.assign(o, { logo: 0, mark: 0, tint: 1, dots: 1, hub: 1, lay: 1 });
      apply();
      reveal();
      arrive();
    };
    world.ready.then(
      () => {
        if (abort.signal.aborted) return;
        const tl = (opening = gsap.timeline({
          onUpdate: apply,
          onComplete: arrive,
        }));
        tl.to(o, { mark: 1, duration: 0.7, ease: 'power2.out' }, 0.15)
          .to(o, { tint: 1, duration: 0.6, ease: 'power1.inOut' }, '+=0.35')
          .to(
            o,
            { mark: 0, dots: 1, duration: 0.55, ease: 'power1.inOut' },
            '+=0.05',
          )
          .to(o, { logo: 0, duration: 2, ease: 'power2.inOut' }, '-=0.15')
          .to(o, { hub: 1, duration: 0.7, ease: 'power2.out' }, '-=0.35')
          .to(o, { lay: 1, duration: 1.6, ease: 'power2.inOut' }, '-=0.45')
          .add(reveal, '-=1.3');
        // Anyone who tries to scroll or press a key is in a hurry: the opening plays out four times faster.
        const hurry = () => tl.timeScale(4);
        for (const ev of ['wheel', 'touchstart', 'keydown', 'pointerdown'])
          addEventListener(ev, hurry, {
            once: true,
            passive: true,
            signal: abort.signal,
          });
      },
      () => {
        if (!abort.signal.aborted) finish();
      },
    );
  } else {
    root.classList.remove('intro');
    apply();
  }

  document.fonts?.ready.then(() => ScrollTrigger.refresh());

  return () => {
    abort.abort();
    opening?.kill();
    observer.disconnect();
    gsap.ticker.remove(tick);
    lenis.destroy();
    root.classList.remove('intro', 'closing');
    acts.forEach((act) => act.style.removeProperty('--spill'));
    for (const el of [...copies, signoff]) {
      el.inert = false;
      el.style.removeProperty('opacity');
      el.style.removeProperty('transform');
    }
    buttons.forEach((button) => button.replaceWith(button.textContent!));
    services.forEach((row) => row.classList.remove('active'));
    links.forEach((a) => a.removeAttribute('aria-current'));
  };
});
