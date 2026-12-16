// The network world: one constellation of points that the camera travels through,
// which later settles into the dot map of Italy with Novara lit (the page's signature move).
// Plain 2D canvas with a hand-rolled perspective projection: no WebGL needed for ~600 points.
import { italyDots, project, PLACES, type Vec2 } from './italy';

export interface WorldState {
  dolly: number; // 0..1 camera travel through the constellation
  dim: number; // 0..1 brightness of the constellation (the silence before the peak dims it)
  morph: number; // 0 constellation, 1 map of Italy
  ignite: number; // 0..1 places lit and routes drawn
  focus: number; // 0..1 camera closes in on Novara
  front: number; // 0..1 near points drawn above the hero headline instead of behind it
}

interface Options {
  back: HTMLCanvasElement;
  front?: HTMLCanvasElement | null;
  labels?: HTMLElement | null;
  pointer?: boolean;
}

type PlaceKey = keyof typeof PLACES | 'valley';

const MAP_Z = 3;
const NEAR = 0.05;
const INK = '236,238,240';
const ORANGE = '255,102,0';
// Routes from Novara: to the open-position cities, and the founders' origin abroad (drawn off the map, to the west).
const ROUTES: { to: PlaceKey; from: number; bend: number }[] = [
  { to: 'milano', from: 0.15, bend: -0.35 },
  { to: 'torino', from: 0.3, bend: 0.35 },
  { to: 'valley', from: 0.45, bend: 0.25 },
];
const VALLEY: Vec2 = [-1.6, -1.5];

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);
const band = (v: number, a: number, b: number) => clamp((v - a) / (b - a));

function rng(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function createWorld({ back, front, labels, pointer = false }: Options) {
  const ctxB = back.getContext('2d')!;
  const ctxF = front?.getContext('2d') ?? null;
  const small = Math.min(window.innerWidth, window.innerHeight) < 700;
  const spacing = small ? 0.064 : 0.049;
  const map = italyDots(spacing);
  const n = map.length;
  const rand = rng(2007);

  const fx = new Float32Array(n), fy = new Float32Array(n), fz = new Float32Array(n), delay = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    fx[i] = (rand() * 2 - 1) * 3;
    fy[i] = (rand() * 2 - 1) * 1.9;
    fz[i] = 0.35 + rand() * 10;
    delay[i] = rand();
  }

  // Constellation links: each point to its nearest neighbour in 3D, when close enough to read as a link.
  const fieldLinks: number[] = [];
  // Map links: each point to one random neighbour on the hex grid, a sparse network rather than a mesh.
  const mapLinks: number[] = [];
  for (let i = 0; i < n; i++) {
    let best = -1, bestD = 1.6;
    const near: number[] = [];
    for (let j = 0; j < n; j++) {
      if (j === i) continue;
      const d3 = Math.hypot(fx[i] - fx[j], fy[i] - fy[j], fz[i] - fz[j]);
      if (d3 < bestD) { bestD = d3; best = j; }
      if (Math.hypot(map[i][0] - map[j][0], map[i][1] - map[j][1]) < spacing * 1.05) near.push(j);
    }
    if (best > i) fieldLinks.push(i, best);
    if (near.length && rand() < 0.8) mapLinks.push(i, near[Math.floor(rand() * near.length)]);
  }

  const places: Record<PlaceKey, Vec2> = {
    novara: project(PLACES.novara),
    milano: project(PLACES.milano),
    torino: project(PLACES.torino),
    valley: VALLEY,
  };
  const labelEls = new Map<string, HTMLElement>();
  const labelW = new Map<string, number>(); // measured once per size, never inside the hot path's write phase
  labels?.querySelectorAll<HTMLElement>('[data-place]').forEach((el) => labelEls.set(el.dataset.place!, el));

  const state: WorldState = { dolly: 0, dim: 1, morph: 0, ignite: 0, focus: 0, front: 0 };
  const ptr = { x: 0, y: 0, tx: 0, ty: 0 };
  let w = 0, h = 0, f = 1, dpr = 1, frame = 0;

  const sx = new Float32Array(n), sy = new Float32Array(n), sa = new Float32Array(n), sr = new Float32Array(n), sd = new Float32Array(n);
  const st = new Float32Array(n); // each point's own progress towards the map

  function resize() {
    const nw = window.innerWidth, nh = window.innerHeight;
    // Ignore mobile URL-bar height jitter: only a real resize re-lays the canvas.
    if (nw === w && Math.abs(nh - h) < 120) return;
    w = nw; h = nh;
    labelW.clear();
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    f = Math.min(h * 1.02, w * 1.25);
    for (const c of [back, front]) {
      if (!c) continue;
      c.width = Math.round(w * dpr);
      c.height = Math.round(h * dpr);
    }
    request();
  }

  function camera() {
    const wide = w > 900;
    const m = ease(clamp(state.morph));
    const fo = ease(clamp(state.focus));
    const cC = { x: ptr.x * 0.12, y: ptr.y * 0.08, z: state.dolly * 3.4 };
    // Map framing: to the right of the copy on wide screens, in the upper half on phones.
    const cM = { x: wide ? (-w * 0.2 * MAP_Z) / f : 0, y: wide ? 0 : (h * 0.1 * MAP_Z) / f, z: 0 };
    const dzF = 0.85;
    const [nx, ny] = places.novara;
    const cF = { x: nx - ((wide ? w * 0.2 : 0) * dzF) / f, y: ny + ((wide ? 0 : h * 0.18) * dzF) / f, z: MAP_Z - dzF };
    return {
      x: lerp(lerp(cC.x, cM.x, m), cF.x, fo),
      y: lerp(lerp(cC.y, cM.y, m), cF.y, fo),
      z: lerp(lerp(cC.z, cM.z, m), cF.z, fo),
    };
  }

  function strokeBuckets(ctx: CanvasRenderingContext2D, segs: number[][], color: string, width: number) {
    ctx.lineWidth = width;
    ctx.strokeStyle = `rgb(${color})`;
    segs.forEach((path, b) => {
      if (!path.length) return;
      ctx.globalAlpha = (b + 1) / segs.length;
      ctx.beginPath();
      for (let k = 0; k < path.length; k += 4) {
        ctx.moveTo(path[k], path[k + 1]);
        ctx.lineTo(path[k + 2], path[k + 3]);
      }
      ctx.stroke();
    });
    ctx.globalAlpha = 1;
  }

  function draw() {
    frame = 0;
    ptr.x += (ptr.tx - ptr.x) * 0.08;
    ptr.y += (ptr.ty - ptr.y) * 0.08;

    const cam = camera();
    const morph = clamp(state.morph);
    const frontOn = ctxF && state.front > 0.01;

    for (const ctx of [ctxB, ctxF]) {
      if (!ctx) continue;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
    }

    // Project every point once.
    for (let i = 0; i < n; i++) {
      const t = ease(clamp(morph * 1.4 - delay[i] * 0.4));
      st[i] = t;
      const x = lerp(fx[i], map[i][0], t);
      const y = lerp(fy[i], map[i][1], t);
      const z = lerp(fz[i], MAP_Z, t);
      const dz = z - cam.z;
      sd[i] = dz;
      if (dz < NEAR) { sa[i] = 0; continue; }
      const s = f / dz;
      sx[i] = w / 2 + (x - cam.x) * s;
      sy[i] = h / 2 + (y - cam.y) * s;
      sr[i] = clamp(0.0055 * s, 0.6, 16);
      const field = band(dz, NEAR, 0.5) * (1 - band(dz, 6, 10.5)) * lerp(state.dim, 1, morph);
      sa[i] = lerp(field, 1, t);
    }

    // Links, alpha-bucketed so each canvas strokes a handful of paths instead of thousands.
    const BUCKETS = 8;
    const segs: number[][] = Array.from({ length: BUCKETS }, () => []);
    // A constellation link lets go as soon as either end starts travelling; a map link forms only once both ends have landed.
    // Otherwise links between points in flight stretch across the whole screen.
    const addLinks = (links: number[], weight: number, toMap: boolean) => {
      if (weight < 0.01) return;
      for (let k = 0; k < links.length; k += 2) {
        const i = links[k], j = links[k + 1];
        const settle = toMap ? band(Math.min(st[i], st[j]), 0.9, 1) : 1 - band(Math.max(st[i], st[j]), 0, 0.15);
        const a = Math.min(sa[i], sa[j]) * weight * settle;
        if (a < 0.04) continue;
        const b = Math.min(BUCKETS - 1, Math.floor(a * BUCKETS));
        segs[b].push(sx[i], sy[i], sx[j], sy[j]);
      }
    };
    addLinks(fieldLinks, 0.32, false);
    addLinks(mapLinks, 0.3, true);
    strokeBuckets(ctxB, segs, INK, 1);

    // Points: near ones are large and soft (out of focus), far ones small and crisp.
    ctxB.fillStyle = `rgb(${INK})`;
    if (ctxF) ctxF.fillStyle = `rgb(${INK})`;
    for (let i = 0; i < n; i++) {
      let a = sa[i];
      if (a < 0.02) continue;
      const r = sr[i];
      if (r > 3.5) a *= 0.45;
      const near = frontOn && sd[i] < 1.0;
      const drawOn = (ctx: CanvasRenderingContext2D, alpha: number) => {
        if (alpha < 0.02) return;
        ctx.globalAlpha = alpha;
        if (r < 1.4) ctx.fillRect(sx[i] - r, sy[i] - r, r * 2, r * 2);
        else { ctx.beginPath(); ctx.arc(sx[i], sy[i], r, 0, Math.PI * 2); ctx.fill(); }
      };
      if (near) { drawOn(ctxF!, a * state.front); drawOn(ctxB, a * (1 - state.front)); }
      else drawOn(ctxB, a);
    }
    ctxB.globalAlpha = 1;
    if (ctxF) ctxF.globalAlpha = 1;

    drawPlaces(cam);
    if (Math.abs(ptr.tx - ptr.x) > 0.001 || Math.abs(ptr.ty - ptr.y) > 0.001) request();
  }

  function screenOf([x, y]: Vec2, cam: { x: number; y: number; z: number }): Vec2 {
    const s = f / (MAP_Z - cam.z);
    return [w / 2 + (x - cam.x) * s, h / 2 + (y - cam.y) * s];
  }

  function drawPlaces(cam: { x: number; y: number; z: number }) {
    const ig = clamp(state.ignite) * band(state.morph, 0.85, 1);
    const pos = {} as Record<PlaceKey, Vec2>;
    (Object.keys(places) as PlaceKey[]).forEach((k) => (pos[k] = screenOf(places[k], cam)));

    if (ig > 0) {
      ctxB.lineWidth = 1.5;
      ctxB.strokeStyle = `rgb(${ORANGE})`;
      const [ax, ay] = pos.novara;
      for (const r of ROUTES) {
        const p = ease(band(ig, r.from, r.from + 0.4));
        if (p <= 0) continue;
        const [bx, by] = pos[r.to];
        // Quadratic arc, bent sideways from the straight line; drawn up to p by sampling.
        const mx = (ax + bx) / 2 - (by - ay) * r.bend, my = (ay + by) / 2 + (bx - ax) * r.bend;
        ctxB.beginPath();
        ctxB.moveTo(ax, ay);
        const steps = 40;
        for (let s = 1; s <= steps * p; s++) {
          const t = s / steps, u = 1 - t;
          ctxB.lineTo(u * u * ax + 2 * u * t * mx + t * t * bx, u * u * ay + 2 * u * t * my + t * t * by);
        }
        ctxB.stroke();
      }
      // Novara: the hub, with a ring that opens as it ignites.
      const ring = ease(band(ig, 0, 0.5));
      ctxB.fillStyle = `rgb(${ORANGE})`;
      ctxB.globalAlpha = ring;
      ctxB.beginPath(); ctxB.arc(ax, ay, 5.5, 0, Math.PI * 2); ctxB.fill();
      ctxB.globalAlpha = ring * 0.9;
      ctxB.beginPath(); ctxB.arc(ax, ay, 6 + 16 * ring, 0, Math.PI * 2); ctxB.stroke();
      for (const k of ['milano', 'torino'] as const) {
        const route = ROUTES.find((r) => r.to === k)!;
        ctxB.globalAlpha = ease(band(ig, route.from + 0.3, route.from + 0.45));
        ctxB.beginPath(); ctxB.arc(pos[k][0], pos[k][1], 3.5, 0, Math.PI * 2); ctxB.fill();
      }
      ctxB.globalAlpha = 1;
    }

    labelEls.forEach((el, key) => {
      const p = pos[key as PlaceKey];
      if (!p) return;
      const route = ROUTES.find((r) => r.to === key);
      let show = key === 'novara' ? band(ig, 0.1, 0.35) : band(ig, (route?.from ?? 0) + 0.3, (route?.from ?? 0) + 0.5);
      // At the close only Novara keeps its label: the camera is there, the rest is context.
      if (key !== 'novara') show *= 1 - band(state.focus, 0, 0.4);
      // Labels stay inside the frame; the off-map one is pinned to the edge its route leaves from.
      let lw = labelW.get(key);
      if (lw === undefined) labelW.set(key, (lw = el.offsetWidth));
      const anchor = el.dataset.anchor;
      let x = key === 'valley' ? Math.max(24, p[0]) : p[0];
      if (anchor === 'left') x = Math.max(x, lw + 20);
      if (anchor === 'right') x = Math.min(x, w - lw - 20);
      const y = key === 'valley' ? Math.max(96, p[1]) : p[1];
      el.style.opacity = String(show);
      el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
    });
  }

  function request() {
    if (!frame) frame = requestAnimationFrame(draw);
  }

  function set(next: Partial<WorldState>) {
    let changed = false;
    for (const k in next) {
      const key = k as keyof WorldState;
      if (next[key] !== undefined && Math.abs(next[key]! - state[key]) > 1e-4) { state[key] = next[key]!; changed = true; }
    }
    if (changed) request();
  }

  window.addEventListener('resize', resize);
  if (pointer) {
    window.addEventListener('pointermove', (e) => {
      ptr.tx = (e.clientX / w) * 2 - 1;
      ptr.ty = (e.clientY / h) * 2 - 1;
      if (state.morph < 0.5) request();
    }, { passive: true });
  }
  resize();

  return { set, get state() { return { ...state }; } };
}
