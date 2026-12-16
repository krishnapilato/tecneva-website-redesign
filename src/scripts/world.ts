// The network world: the dot map of Italy, laid back in perspective and never still.
// It opens as the Tecneva wordmark, whose points fly into the map (the opening); traffic runs along its links;
// and each service the visitor reads lights its own web of points across the whole country (the peak).
// Plain 2D canvas with a hand-rolled perspective projection: no WebGL needed for ~600 points.
import { italyDots, project, PLACES, MAP_HALF_H, type Vec2 } from './italy';

/** One web per service in the services act. */
export const SECTORS = 6;

export interface WorldState {
  focus: number; // 0 the whole map, 1 the camera close on Novara
  tilt: number; // radians the map lies back from facing the viewer
  dim: number; // 0..1 brightness of the unlit network
  lit: number; // 0..SECTORS service webs lit, one after another; SECTORS..SECTORS+1 the completion flash
  flow: number; // 0..1 traffic running along the links
  toMilano: number; // 0..1 routes drawn out of Novara
  toTorino: number;
  toValley: number;
  logo: number; // 0..1 points held in the shape of the Tecneva wordmark (the opening)
  mark: number; // 0..1 the solid wordmark drawn before it turns into points
  tint: number; // 0 brand orange, 1 the grey of the points
  dots: number; // 0..1 overall opacity of points and links
  hub: number; // 0..1 Novara lit
}

interface Options {
  canvas: HTMLCanvasElement;
  labels?: HTMLElement | null;
  pointer?: boolean; // the map turns a little towards the pointer
  ambient?: boolean; // traffic, breathing hub and drift; off under reduced motion
  logoSrc?: string;
}

type PlaceKey = keyof typeof PLACES | 'valley';
type RouteKey = 'toMilano' | 'toTorino' | 'toValley';

const MAP_Z = 3;
const INK = '236,238,240';
const ORANGE = '255,102,0';
// Routes from Novara: to the open-position cities, and the founders' origin abroad (drawn off the map, to the west).
const ROUTES: { to: PlaceKey; key: RouteKey; bend: number }[] = [
  { to: 'milano', key: 'toMilano', bend: -0.35 },
  { to: 'torino', key: 'toTorino', bend: 0.35 },
  { to: 'valley', key: 'toValley', bend: 0.25 },
];
const VALLEY: Vec2 = [-1.6, -1.5];

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);
const band = (v: number, a: number, b: number) => clamp((v - a) / (b - a));
const smooth = (a: number, b: number, v: number) => { const t = band(v, a, b); return t * t * (3 - 2 * t); };
// The wordmark is the orange part of the logo: coverage from alpha and from how far red sits above blue,
// so the grey tagline and any white background drop out.
const coverage = (d: Uint8ClampedArray, k: number) => (d[k + 3] / 255) * clamp((d[k] - d[k + 2]) / 180);

function rng(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function createWorld({ canvas, labels, pointer = false, ambient = false, logoSrc }: Options) {
  const ctx = canvas.getContext('2d')!;
  const small = Math.min(window.innerWidth, window.innerHeight) < 700;
  const spacing = small ? 0.064 : 0.049;
  const map = italyDots(spacing);
  const n = map.length;
  const rand = rng(2007);

  // Base network: each point to one random hex neighbour, a sparse net rather than a mesh.
  // Service webs: every point belongs to one of SECTORS webs spread over the whole country (fields of work, not regions),
  // linked to its nearest web-mates so each web reads as its own network when it lights.
  const sector = new Uint8Array(n);
  for (let i = 0; i < n; i++) sector[i] = Math.floor(rand() * SECTORS);
  const links: number[] = [];
  const webs: number[][] = Array.from({ length: SECTORS }, () => []);
  const seen = new Set<number>();
  const addWeb = (i: number, j: number) => {
    const key = Math.min(i, j) * n + Math.max(i, j);
    if (seen.has(key)) return;
    seen.add(key);
    webs[sector[i]].push(i, j);
  };
  for (let i = 0; i < n; i++) {
    const near: number[] = [];
    let b1 = -1, d1 = Infinity, b2 = -1, d2 = Infinity;
    for (let j = 0; j < n; j++) {
      if (j === i) continue;
      const d = Math.hypot(map[i][0] - map[j][0], map[i][1] - map[j][1]);
      if (d < spacing * 1.05) near.push(j);
      if (sector[j] !== sector[i]) continue;
      if (d < d1) { b2 = b1; d2 = d1; b1 = j; d1 = d; } else if (d < d2) { b2 = j; d2 = d; }
    }
    if (near.length && rand() < 0.8) links.push(i, near[Math.floor(rand() * near.length)]);
    if (b1 >= 0 && d1 < spacing * 4.5) addWeb(i, b1);
    if (b2 >= 0 && d2 < spacing * 4.5 && rand() < 0.6) addWeb(i, b2);
  }
  const adj: number[][] = Array.from({ length: n }, () => []);
  for (let k = 0; k < links.length; k += 2) { adj[links[k]].push(links[k + 1]); adj[links[k + 1]].push(links[k]); }
  const hubs = Array.from({ length: n }, (_, i) => i).filter((i) => adj[i].length);

  // Traffic: packets that hop from link to link, never straight back if they can help it.
  const PK = small ? 40 : 72;
  const pkA = new Int32Array(PK), pkB = new Int32Array(PK), pkT = new Float32Array(PK), pkV = new Float32Array(PK);
  const hop = (k: number, from: number, back: number) => {
    const next = adj[from].filter((j) => j !== back);
    const options = next.length ? next : adj[from];
    pkA[k] = from;
    pkB[k] = options[Math.floor(Math.random() * options.length)];
  };
  for (let k = 0; k < PK; k++) {
    hop(k, hubs[Math.floor(Math.random() * hubs.length)], -1);
    pkT[k] = Math.random();
    pkV[k] = 0.7 + Math.random() * 0.8;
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

  const state: WorldState = {
    focus: 0, tilt: 0, dim: 1, lit: 0, flow: 0, toMilano: 0, toTorino: 0, toValley: 0,
    logo: 0, mark: 0, tint: 0, dots: 1, hub: 0,
  };
  const ptr = { x: 0, y: 0, tx: 0, ty: 0 };
  let w = 0, h = 0, f = 1, dpr = 1, frame = 0, last = 0, now = 0;

  const sx = new Float32Array(n), sy = new Float32Array(n), sa = new Float32Array(n), sr = new Float32Array(n);
  const sl = new Float32Array(n); // each point's hold on the wordmark

  // The opening: every map point starts on the wordmark. Coordinates are in logo widths around the screen centre.
  const lu = new Float32Array(n), lv = new Float32Array(n), ld = new Float32Array(n), lift = new Float32Array(n);
  let crop: HTMLCanvasElement | null = null, aspect = 0;
  let markOrange: HTMLCanvasElement | null = null, markGrey: HTMLCanvasElement | null = null;
  const logoW = () => Math.min(w * (w < 700 ? 0.8 : 0.5), 640);

  async function loadLogo(src: string) {
    const img = new Image();
    img.src = src;
    await img.decode();
    const W = img.naturalWidth, H = img.naturalHeight;
    const c = document.createElement('canvas');
    c.width = W; c.height = H;
    const cx = c.getContext('2d', { willReadFrequently: true })!;
    cx.drawImage(img, 0, 0);
    const d = cx.getImageData(0, 0, W, H).data;
    const cov = new Float32Array(W * H);
    let x0 = W, y0 = H, x1 = -1, y1 = -1, area = 0;
    for (let k = 0; k < W * H; k++) {
      const v = (cov[k] = coverage(d, k * 4));
      if (v < 0.4) continue;
      const x = k % W, y = (k / W) | 0;
      x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y);
      if (v > 0.5) area++;
    }
    if (x1 < x0) throw new Error('logo: no wordmark found');
    x0 = Math.max(0, x0 - 1); y0 = Math.max(0, y0 - 1); x1 = Math.min(W, x1 + 2); y1 = Math.min(H, y1 + 2);
    const cw = x1 - x0, ch = y1 - y0;
    aspect = ch / cw;
    crop = document.createElement('canvas');
    crop.width = cw; crop.height = ch;
    crop.getContext('2d')!.drawImage(img, x0, y0, cw, ch, 0, 0, cw, ch);

    // Candidates on a hex grid inside the letters, about a quarter more than needed, then thinned evenly to n.
    const g = Math.sqrt(area / (cw * cw) / (n * 1.25 * 0.866));
    const cand: number[] = [];
    let row = 0;
    for (let v = g / 2; v < aspect; v += g * 0.866, row++) {
      for (let u = (row % 2 ? g / 2 : 0) + g / 4; u < 1; u += g) {
        const px = Math.floor(x0 + u * cw), py = Math.floor(y0 + v * cw);
        if (px < W && py < H && cov[py * W + px] > 0.5) cand.push(u - 0.5, v - aspect / 2);
      }
    }
    const m = cand.length / 2;
    if (!m) throw new Error('logo: no points');
    const pu = new Float32Array(n), pv = new Float32Array(n);
    for (let k = 0; k < n; k++) {
      const j = m >= n ? Math.floor((k * m) / n) : k < m ? k : Math.floor(rand() * m);
      pu[k] = cand[j * 2]; pv[k] = cand[j * 2 + 1];
    }
    // Pair by horizontal order: the word unfolds left to right into the peninsula, west to east.
    const idx = () => Array.from({ length: n }, (_, i) => i);
    const text = idx().sort((a, b) => pu[a] - pu[b]);
    const land = idx().sort((a, b) => map[a][0] + map[a][1] * 0.15 - (map[b][0] + map[b][1] * 0.15));
    for (let r = 0; r < n; r++) {
      const i = land[r], k = text[r];
      lu[i] = pu[k]; lv[i] = pv[k];
      ld[i] = clamp(1 - r / n + (rand() - 0.5) * 0.15); // leftmost letters let go first
      lift[i] = 0.35 + rand() * 0.9; // how far towards the camera a point arcs on its way
    }
    buildMark();
    request();
  }

  // The solid wordmark at screen size: the small PNG is upscaled, then its edge re-thresholded so it stays crisp.
  function buildMark() {
    if (!crop || !w) return;
    const W = Math.max(1, Math.round(logoW() * dpr)), H = Math.max(1, Math.round(logoW() * aspect * dpr));
    const c = document.createElement('canvas');
    c.width = W; c.height = H;
    const cx = c.getContext('2d', { willReadFrequently: true })!;
    cx.imageSmoothingQuality = 'high';
    cx.drawImage(crop, 0, 0, W, H);
    const img = cx.getImageData(0, 0, W, H);
    const d = img.data;
    for (let k = 0; k < d.length; k += 4) {
      const a = smooth(0.3, 0.7, coverage(d, k));
      d[k] = d[k + 1] = d[k + 2] = 255;
      d[k + 3] = a * 255;
    }
    cx.putImageData(img, 0, 0);
    const tinted = (rgb: string) => {
      const t = document.createElement('canvas');
      t.width = W; t.height = H;
      const tx = t.getContext('2d')!;
      tx.drawImage(c, 0, 0);
      tx.globalCompositeOperation = 'source-in';
      tx.fillStyle = `rgb(${rgb})`;
      tx.fillRect(0, 0, W, H);
      return t;
    };
    markOrange = tinted(ORANGE);
    markGrey = tinted(INK);
  }

  const ready = logoSrc ? loadLogo(logoSrc) : Promise.reject(new Error('logo: no source'));
  ready.catch(() => {}); // the caller decides what a missing logo means; never an unhandled rejection

  function resize() {
    const nw = window.innerWidth, nh = window.innerHeight;
    // Ignore mobile URL-bar height jitter: only a real resize re-lays the canvas.
    if (nw === w && Math.abs(nh - h) < 120) return;
    w = nw; h = nh;
    labelW.clear();
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    f = Math.min(h * 1.02, w * 1.25);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    buildMark();
    request();
  }

  // Map plane to world: the map lies back by `tilt` around its centre line (north goes away from the viewer)
  // and turns a little towards the pointer once the opening is over.
  let cosP = 1, sinP = 0, cosY = 1, sinY = 0;
  const v3 = [0, 0, 0];
  function orient() {
    const held = 1 - clamp(state.logo);
    const pitch = state.tilt + ptr.y * 0.06 * held;
    const yaw = ptr.x * 0.09 * held;
    cosP = Math.cos(pitch); sinP = Math.sin(pitch); cosY = Math.cos(yaw); sinY = Math.sin(yaw);
  }
  function toWorld(x: number, y: number) {
    const z1 = -y * sinP;
    v3[0] = x * cosY + z1 * sinY;
    v3[1] = y * cosP;
    v3[2] = MAP_Z - x * sinY + z1 * cosY;
    return v3;
  }

  function camera() {
    const wide = w > 900;
    const fo = ease(clamp(state.focus));
    // Whole map: to the right of the copy column on wide screens. On phones the whole country has to fit the band
    // above the panels (the peak is unreadable with half of Italy under a panel): the camera backs off until the map
    // is about 36% of the screen tall, centred a quarter of the way down.
    let mx = (-w * 0.23 * MAP_Z) / f, my = 0, mz = 0;
    if (!wide) {
      const s = (h * 0.36) / (2 * MAP_HALF_H * Math.max(0.5, cosP));
      mx = 0; mz = MAP_Z - f / s; my = (h * 0.24) / s;
    }
    const [nx, ny, nz] = toWorld(...places.novara);
    const dz = 0.9;
    const fx = nx - ((wide ? w * 0.2 : 0) * dz) / f, fy = ny + ((wide ? 0 : h * 0.18) * dz) / f;
    // A slow drift so the map is never quite still.
    const drift = ambient ? 1 : 0;
    return {
      x: lerp(mx, fx, fo) + Math.sin(now * 0.00021) * 0.014 * drift,
      y: lerp(my, fy, fo) + Math.cos(now * 0.00017) * 0.01 * drift,
      z: lerp(mz, nz - dz, fo),
    };
  }

  function strokeBuckets(segs: number[][], color: string, width: number, scale = 1) {
    ctx.lineWidth = width;
    ctx.strokeStyle = `rgb(${color})`;
    segs.forEach((path, b) => {
      if (!path.length) return;
      ctx.globalAlpha = ((b + 1) / segs.length) * scale;
      ctx.beginPath();
      for (let k = 0; k < path.length; k += 4) {
        ctx.moveTo(path[k], path[k + 1]);
        ctx.lineTo(path[k + 2], path[k + 3]);
      }
      ctx.stroke();
    });
    ctx.globalAlpha = 1;
  }

  function draw(t: number) {
    frame = 0;
    const dt = last ? Math.min(0.05, (t - last) / 1000) : 0;
    last = t; now = t;
    ptr.x += (ptr.tx - ptr.x) * 0.06;
    ptr.y += (ptr.ty - ptr.y) * 0.06;
    orient();
    const cam = camera();
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    const lw = logoW();
    const onLogo = crop !== null && state.logo > 0.001;
    const perPx = (MAP_Z - cam.z) / f; // world units per screen pixel on the map plane

    if (state.mark > 0.005 && markOrange && markGrey) {
      const lh = lw * aspect, k = 0.97 + 0.03 * state.mark; // settles from a hair smaller as it appears
      ctx.save();
      ctx.translate(w / 2, h / 2);
      ctx.scale(k, k);
      ctx.globalAlpha = state.mark * state.tint * 0.72;
      ctx.drawImage(markGrey, -lw / 2, -lh / 2, lw, lh);
      ctx.globalAlpha = state.mark * (1 - state.tint);
      ctx.drawImage(markOrange, -lw / 2, -lh / 2, lw, lh);
      ctx.restore();
    }

    // Project every point once.
    for (let i = 0; i < n; i++) {
      let [x, y, z] = toWorld(map[i][0], map[i][1]);
      const l = onLogo ? ease(clamp((state.logo - ld[i] * 0.4) / 0.6)) : 0;
      sl[i] = l;
      if (l > 0) {
        x = lerp(x, cam.x + lu[i] * lw * perPx, l);
        y = lerp(y, cam.y + lv[i] * lw * perPx, l);
        z = lerp(z, MAP_Z, l) - Math.sin(Math.PI * l) * lift[i];
      }
      const dz = z - cam.z;
      if (dz < 0.05) { sa[i] = 0; continue; }
      const s = f / dz;
      sx[i] = w / 2 + (x - cam.x) * s;
      sy[i] = h / 2 + (y - cam.y) * s;
      sr[i] = clamp(0.0055 * s, 0.6, 10);
      // Haze: the far side of the tilted map fades, which is most of what reads as depth.
      sa[i] = state.dots * (1 - 0.55 * band(dz, 2.4, 4.4)) * lerp(state.dim, 1, l);
    }

    // Base links, alpha-bucketed so the canvas strokes a handful of paths instead of hundreds.
    // A link forms only once both ends have landed, or links between points in flight stretch across the screen.
    const BUCKETS = 8;
    const segs: number[][] = Array.from({ length: BUCKETS }, () => []);
    for (let k = 0; k < links.length; k += 2) {
      const i = links[k], j = links[k + 1];
      const a = Math.min(sa[i], sa[j]) * 0.32 * (1 - band(Math.max(sl[i], sl[j]), 0, 0.08));
      if (a < 0.03) continue;
      segs[Math.min(BUCKETS - 1, Math.floor((a / 0.32) * BUCKETS))].push(sx[i], sy[i], sx[j], sy[j]);
    }
    strokeBuckets(segs, INK, 1, 0.32);

    // Service webs. The web being read draws itself in orange; the ones already read stay lit in white;
    // past the last one the whole network flashes orange once.
    const lit = state.lit;
    const current = lit < SECTORS ? Math.floor(lit) : -1;
    const flash = Math.sin(Math.PI * clamp(lit - SECTORS));
    const webAmount = (k: number) => ease(clamp(lit - k));
    for (let k = 0; k < SECTORS; k++) {
      const a = webAmount(k);
      if (a <= 0) continue;
      const web = webs[k];
      const hot = k === current;
      ctx.lineWidth = hot ? 1.4 : 1.1;
      const pass = (rgb: string, alpha: number) => {
        if (alpha < 0.02) return;
        ctx.strokeStyle = `rgb(${rgb})`;
        ctx.globalAlpha = alpha;
        ctx.beginPath();
        for (let m = 0; m < web.length; m += 2) {
          const i = web[m], j = web[m + 1];
          if (sa[i] < 0.02 || sa[j] < 0.02) continue;
          ctx.moveTo(sx[i], sy[i]);
          ctx.lineTo(lerp(sx[i], sx[j], a), lerp(sy[i], sy[j], a));
        }
        ctx.stroke();
      };
      if (hot) pass(ORANGE, 0.9 * state.dots);
      else { pass(INK, 0.5 * state.dots * (1 - flash)); pass(ORANGE, 0.9 * state.dots * flash); }
    }
    ctx.globalAlpha = 1;

    // Points: near ones larger (perspective does that), lit ones larger again.
    const dot = (i: number, r: number) => {
      if (r < 1.4) ctx.fillRect(sx[i] - r, sy[i] - r, r * 2, r * 2);
      else { ctx.beginPath(); ctx.arc(sx[i], sy[i], r, 0, Math.PI * 2); ctx.fill(); }
    };
    ctx.fillStyle = `rgb(${INK})`;
    for (let i = 0; i < n; i++) {
      if (sa[i] < 0.02 || webAmount(sector[i]) > 0) continue;
      ctx.globalAlpha = sa[i];
      dot(i, sr[i]);
    }
    for (let i = 0; i < n; i++) {
      const a = webAmount(sector[i]);
      if (a <= 0 || sa[i] < 0.02) continue;
      const hot = sector[i] === current;
      const r = sr[i] * (1 + 0.6 * a);
      const alpha = Math.max(sa[i], a * state.dots);
      ctx.fillStyle = `rgb(${hot ? ORANGE : INK})`;
      ctx.globalAlpha = alpha;
      dot(i, r);
      if (!hot && flash > 0.02) { ctx.fillStyle = `rgb(${ORANGE})`; ctx.globalAlpha = alpha * flash; dot(i, r); }
    }
    ctx.globalAlpha = 1;

    // Traffic.
    const live = ambient ? state.flow * state.dots : 0;
    if (live > 0.01) {
      const count = Math.round(PK * clamp(state.flow));
      const speed = 1.2 + 2.4 * state.flow;
      ctx.strokeStyle = `rgb(${INK})`;
      ctx.fillStyle = `rgb(${INK})`;
      ctx.lineWidth = 1.5;
      for (let k = 0; k < PK; k++) {
        pkT[k] += pkV[k] * dt * speed;
        while (pkT[k] >= 1) { pkT[k] -= 1; hop(k, pkB[k], pkA[k]); }
        if (k >= count) continue;
        const i = pkA[k], j = pkB[k];
        if (sa[i] < 0.02 || sa[j] < 0.02 || sl[i] > 0 || sl[j] > 0) continue;
        const p = pkT[k], q = Math.max(0, p - 0.45);
        const x = lerp(sx[i], sx[j], p), y = lerp(sy[i], sy[j], p);
        ctx.globalAlpha = 0.45 * live;
        ctx.beginPath(); ctx.moveTo(lerp(sx[i], sx[j], q), lerp(sy[i], sy[j], q)); ctx.lineTo(x, y); ctx.stroke();
        ctx.globalAlpha = 0.95 * live;
        const r = Math.max(1.2, (sr[i] + sr[j]) * 0.5);
        ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
      }
      ctx.globalAlpha = 1;
    }

    drawPlaces(cam, flash);
    if (ambient || Math.abs(ptr.tx - ptr.x) > 0.001 || Math.abs(ptr.ty - ptr.y) > 0.001) request();
  }

  function screenOf(p: Vec2, cam: { x: number; y: number; z: number }): Vec2 {
    const [x, y, z] = toWorld(p[0], p[1]);
    const s = f / Math.max(0.05, z - cam.z);
    return [w / 2 + (x - cam.x) * s, h / 2 + (y - cam.y) * s];
  }

  function drawPlaces(cam: { x: number; y: number; z: number }, flash: number) {
    const landed = 1 - clamp(state.logo);
    const pos = {} as Record<PlaceKey, Vec2>;
    (Object.keys(places) as PlaceKey[]).forEach((k) => (pos[k] = screenOf(places[k], cam)));
    const [ax, ay] = pos.novara;
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = `rgb(${ORANGE})`;
    ctx.fillStyle = `rgb(${ORANGE})`;

    for (const r of ROUTES) {
      const p = ease(clamp(state[r.key])) * landed;
      if (p <= 0) continue;
      const [bx, by] = pos[r.to];
      // Quadratic arc, bent sideways from the straight line; drawn up to p by sampling.
      const mx = (ax + bx) / 2 - (by - ay) * r.bend, my = (ay + by) / 2 + (bx - ax) * r.bend;
      ctx.globalAlpha = 1;
      ctx.beginPath();
      ctx.moveTo(ax, ay);
      const steps = 40;
      for (let s = 1; s <= steps * p; s++) {
        const t = s / steps, u = 1 - t;
        ctx.lineTo(u * u * ax + 2 * u * t * mx + t * t * bx, u * u * ay + 2 * u * t * my + t * t * by);
      }
      ctx.stroke();
      if (r.to !== 'valley') {
        ctx.globalAlpha = band(p, 0.85, 1);
        ctx.beginPath(); ctx.arc(bx, by, 3.5, 0, Math.PI * 2); ctx.fill();
      }
    }

    // Novara: the hub, with a ring that opens as it lights and breathes while the network is live.
    const ring = ease(clamp(state.hub)) * landed;
    if (ring > 0) {
      const breath = ambient ? (0.5 + 0.5 * Math.sin(now * 0.0022)) * 5 : 0;
      ctx.globalAlpha = ring;
      ctx.beginPath(); ctx.arc(ax, ay, 5.5 + 2 * flash, 0, Math.PI * 2); ctx.fill();
      ctx.globalAlpha = ring * (0.75 - 0.35 * (breath / 5));
      ctx.beginPath(); ctx.arc(ax, ay, 6 + 16 * ring + breath + 14 * flash, 0, Math.PI * 2); ctx.stroke();
    }
    ctx.globalAlpha = 1;

    labelEls.forEach((el, key) => {
      const p = pos[key as PlaceKey];
      if (!p) return;
      const route = ROUTES.find((r) => r.to === key);
      let show = key === 'novara' ? ring : band(state[route!.key] * landed, 0.6, 1);
      // Close on Novara, the cities around it are context; the off-map origin is pinned to the edge and stays.
      if (key === 'milano' || key === 'torino') show *= 1 - band(state.focus, 0, 0.4);
      let lw2 = labelW.get(key);
      if (lw2 === undefined) labelW.set(key, (lw2 = el.offsetWidth));
      const anchor = el.dataset.anchor;
      let x = key === 'valley' ? Math.max(24, p[0]) : p[0];
      if (anchor === 'left') x = Math.max(x, lw2 + 20);
      if (anchor === 'right') x = Math.min(x, w - lw2 - 20);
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
      request();
    }, { passive: true });
  }
  resize();

  return { set, ready, get state() { return { ...state }; } };
}
