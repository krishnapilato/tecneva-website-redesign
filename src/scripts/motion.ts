// The only Lenis + GSAP setup on the site. Every scene reports its scroll progress here,
// and one function turns those numbers into the state of the shared network world.
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { createWorld } from './world';

gsap.registerPlugin(ScrollTrigger);

const $ = <T extends Element = HTMLElement>(s: string) => document.querySelector<T>(s);
const band = (v: number, a: number, b: number) => Math.min(1, Math.max(0, (v - a) / (b - a)));

const back = $<HTMLCanvasElement>('[data-world="back"]');
const world = back
  ? createWorld({
      back,
      front: $<HTMLCanvasElement>('[data-world="front"]'),
      labels: $('[data-world="labels"]'),
      pointer: matchMedia('(hover: hover) and (pointer: fine)').matches,
    })
  : null;
const grid = $('.world-grid');

setupRail();

const mm = gsap.matchMedia();

// Reduced motion: no smooth scroll, no scrubbing. The world is drawn once, already resolved into the lit map.
mm.add('(prefers-reduced-motion: reduce)', () => {
  world?.set({ dolly: 0, dim: 1, morph: 1, ignite: 1, focus: 0, front: 0 });
});

mm.add('(prefers-reduced-motion: no-preference)', () => {
  const lenis = new Lenis({ anchors: true });
  lenis.on('scroll', ScrollTrigger.update);
  const tick = (time: number) => lenis.raf(time * 1000);
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);

  const p = { intro: 0, hero: 0, about: 0, services: 0, silence: 0, network: 0, close: 0 };
  const apply = () => {
    if (!world) return;
    const dolly = 0.55 * p.hero + 0.25 * p.about + 0.2 * p.services - 0.25 * (1 - p.intro);
    world.set({
      dolly,
      dim: 1 - 0.75 * p.silence * (1 - band(p.network, 0, 0.12)),
      morph: band(p.network, 0.1, 0.55),
      ignite: band(p.network, 0.5, 0.85),
      focus: p.close,
      front: 1 - band(p.hero, 0.85, 1),
    });
    if (grid) {
      grid.style.setProperty('--cam', dolly.toFixed(4));
      grid.style.opacity = String(1 - 0.65 * band(p.network, 0.1, 0.55));
    }
  };
  const track = (key: keyof typeof p, trigger: string, start = 'top top', end = 'bottom bottom') =>
    ScrollTrigger.create({ trigger, start, end, onUpdate: (st) => { p[key] = st.progress; apply(); }, onRefresh: (st) => { p[key] = st.progress; apply(); } });

  // Opening: the camera eases into the constellation while the claim arrives.
  gsap.to(p, { intro: 1, duration: 2.2, ease: 'power3.out', onUpdate: apply });
  gsap.from('.hero-copy > *', { opacity: 0, y: 28, duration: 1.1, ease: 'power3.out', stagger: 0.12, delay: 0.25 });

  // 1. Hero: five planes at different depths. The claim sits between the far points and the near ones.
  track('hero', '#benvenuto');
  const heroTl = gsap.timeline({ scrollTrigger: { trigger: '#benvenuto', start: 'top top', end: 'bottom bottom', scrub: true } });
  heroTl
    .to('.hero-haze', { yPercent: -12, ease: 'none', duration: 1 }, 0)
    .to('.hero-copy', { scale: 0.9, y: -60, opacity: 0, ease: 'power1.in', duration: 0.4 }, 0.55);

  // 2. About: the names of where it started pass laterally behind the copy.
  track('about', '#chi-siamo', 'top bottom', 'bottom top');
  gsap.to('.pan-track', { xPercent: -55, ease: 'none', scrollTrigger: { trigger: '#chi-siamo', start: 'top bottom', end: 'bottom top', scrub: true } });

  // 3. Mission: each promise is wiped on, the way you would underline a commitment.
  gsap.utils.toArray<HTMLElement>('.promises .wipe').forEach((el) => {
    gsap.fromTo(el, { clipPath: 'inset(0% 100% 0% 0%)' }, {
      clipPath: 'inset(0% 0% 0% 0%)', ease: 'none',
      scrollTrigger: { trigger: el, start: 'top 85%', end: 'top 45%', scrub: true },
    });
  });

  // 4. Services: a window onto the next scene opens until it is the scene.
  track('services', '#servizi', 'top bottom', 'top top');
  const narrow = () => innerWidth < 900;
  gsap.timeline({ scrollTrigger: { trigger: '.portal-track', start: 'top top', end: 'bottom bottom', scrub: true, invalidateOnRefresh: true } })
    .fromTo('.portal-window',
      { clipPath: () => (narrow() ? 'inset(30% 10% 30% 10% round 24px)' : 'inset(28% 32% 28% 32% round 28px)') },
      { clipPath: 'inset(0% 0% 0% 0% round 0px)', ease: 'power2.inOut', duration: 0.8 }, 0)
    .fromTo('.portal-inner', { scale: 1.25 }, { scale: 1, ease: 'power2.inOut', duration: 0.8 }, 0)
    .to({}, { duration: 0.2 });
  gsap.to('.domains-track', { xPercent: -50, ease: 'none', scrollTrigger: { trigger: '.services-body', start: 'top bottom', end: 'bottom top', scrub: true } });

  // 5. Silence: the world dims and nothing else happens.
  track('silence', '.silence', 'top bottom', 'bottom bottom');

  // 6. The network, the peak: the constellation becomes Italy and Novara lights up.
  track('network', '#rete');
  gsap.fromTo('.network-copy', { opacity: 0, y: 30 }, {
    opacity: 1, y: 0, ease: 'none',
    scrollTrigger: { trigger: '#rete', start: () => `top+=${innerHeight * 0.95} top`, end: () => `top+=${innerHeight * 1.35} top`, scrub: true, invalidateOnRefresh: true },
  });

  // 7. Products: the Isarflow schematic is drawn as you read it.
  gsap.fromTo('.diagram [data-draw]', { strokeDashoffset: 1 }, {
    strokeDashoffset: 0, ease: 'none', stagger: 0.06,
    scrollTrigger: { trigger: '.diagram', start: 'top 85%', end: 'bottom 55%', scrub: true },
  });

  // 9. Contact: the camera settles on Novara and holds. It arrives as the section reaches the top,
  // so on phones (where the contact card is taller than the screen) Novara is in frame before the card covers it.
  track('close', '#contatti', 'top bottom', 'top top');

  // Generic reveal, opacity and transform only; content stays in the accessibility tree.
  gsap.set('[data-reveal]', { opacity: 0 });
  ScrollTrigger.batch('[data-reveal]', {
    start: 'top 88%',
    once: true,
    onEnter: (els) => gsap.fromTo(els, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out', stagger: 0.08, overwrite: true }),
  });

  document.fonts?.ready.then(() => ScrollTrigger.refresh());

  return () => {
    gsap.ticker.remove(tick);
    lenis.destroy();
  };
});

// Station rail: marks where the reader is, and lets them jump to any station.
function setupRail() {
  const links = [...document.querySelectorAll<HTMLAnchorElement>('[data-rail]')];
  const rail = $('.rail');
  if (!links.length || !rail) return;
  const sections = [...document.querySelectorAll<HTMLElement>('[data-station]')];
  const mark = (i: number) => {
    links.forEach((a, k) => {
      a.classList.toggle('is-past', k < i);
      if (k === i) a.setAttribute('aria-current', 'location');
      else a.removeAttribute('aria-current');
    });
    rail.style.setProperty('--rail', String(i / (links.length - 1)));
  };
  sections.forEach((section, i) => {
    ScrollTrigger.create({ trigger: section, start: 'top 55%', end: 'bottom 55%', onToggle: (st) => st.isActive && mark(i) });
  });
  mark(0);
}
