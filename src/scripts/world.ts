import { italyDots, project, PLACES, MAP_HALF_H, type Vec2 } from './italy';

interface WorldState {
  scene: number;
  service: number;
  lay: number;
  logo: number; // 0..1 points held in the shape of the Tecneva wordmark (the opening)
  mark: number; // 0..1 the solid wordmark drawn before it turns into points
  tint: number; // 0 brand orange, 1 the grey of the points
  dots: number; // 0..1 overall opacity of points and links
  hub: number; // 0..1 Novara lit
}

interface Options {
  ctx: CanvasRenderingContext2D;
  labels?: HTMLElement | null;
  pointer?: boolean; // the map turns a little towards the pointer
  layers: number;
  signal: AbortSignal;
  logoSrc?: string;
}

type PlaceKey = keyof typeof PLACES;

const MAP_Z = 3;
const INK = '108,108,108'; // the original site's grey: points, links, traffic and the wordmark once it turns grey
const ORANGE = '255,102,0';
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const ease = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2;
const band = (v: number, a: number, b: number) => clamp((v - a) / (b - a));
const smooth = (a: number, b: number, v: number) => {
  const t = band(v, a, b);
  return t * t * (3 - 2 * t);
};
// The wordmark is the orange part of the logo: coverage from alpha and from how far red sits above blue,
// so the grey tagline and any white background drop out.
const coverage = (d: Uint8ClampedArray, k: number) =>
  (d[k + 3] / 255) * clamp((d[k] - d[k + 2]) / 180);

function rng(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function createWorld({
  ctx,
  labels,
  pointer = false,
  signal,
  layers,
  logoSrc,
}: Options) {
  const { canvas } = ctx;
  const small = Math.min(window.innerWidth, window.innerHeight) < 700;
  const spacing = small ? 0.064 : 0.049;
  const map = italyDots(spacing);
  const n = map.length;
  const rand = rng(2007);

  // Keep the opening's seeded point order, including its original neighbour sampling.
  const sector = Array.from({ length: n }, () => Math.floor(rand() * layers));
  const links: number[] = [];
  for (let i = 0; i < n; i++) {
    const near: number[] = [];
    let peers = 0;
    for (let j = 0; j < n; j++) {
      if (j === i) continue;
      const d = Math.hypot(map[i][0] - map[j][0], map[i][1] - map[j][1]);
      if (d < spacing * 1.05) near.push(j);
      if (sector[j] === sector[i] && d < spacing * 4.5) peers++;
    }
    if (near.length && rand() < 0.8)
      links.push(i, near[Math.floor(rand() * near.length)]);
    if (peers >= 2) rand();
  }
  const adj: number[][] = Array.from({ length: n }, () => []);
  for (let k = 0; k < links.length; k += 2) {
    adj[links[k]].push(links[k + 1]);
    adj[links[k + 1]].push(links[k]);
  }
  const hubs = Array.from({ length: n }, (_, i) => i).filter(
    (i) => adj[i].length,
  );

  // Traffic: packets that hop from link to link, never straight back if they can help it.
  const PK = small ? 40 : 72;
  const pkA = new Int32Array(PK),
    pkB = new Int32Array(PK),
    pkT = new Float32Array(PK),
    pkV = new Float32Array(PK);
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
  };
  const labelEls = new Map<string, HTMLElement>();
  labels
    ?.querySelectorAll<HTMLElement>('[data-place]')
    .forEach((el) => labelEls.set(el.dataset.place!, el));

  const state: WorldState = {
    scene: 0,
    service: 0,
    lay: 0,
    logo: 0,
    mark: 0,
    tint: 0,
    dots: 1,
    hub: 0,
  };
  const ptr = { x: 0, y: 0, tx: 0, ty: 0 };
  let w = 0,
    h = 0,
    f = 1,
    dpr = 1,
    frame = 0,
    last = 0,
    now = 0;

  const sx = new Float32Array(n),
    sy = new Float32Array(n),
    sa = new Float32Array(n),
    sr = new Float32Array(n);
  const sl = new Float32Array(n); // each point's hold on the wordmark

  // The opening: every map point starts on the wordmark. Coordinates are in logo widths around the screen centre.
  const lu = new Float32Array(n),
    lv = new Float32Array(n),
    ld = new Float32Array(n),
    lift = new Float32Array(n);
  let crop: HTMLCanvasElement | null = null,
    aspect = 0;
  let markOrange: HTMLCanvasElement | null = null,
    markGrey: HTMLCanvasElement | null = null;
  const logoW = () => Math.min(w * (w < 700 ? 0.8 : 0.5), 640);

  async function loadLogo(src: string) {
    const img = new Image();
    img.src = src;
    await img.decode();
    const W = img.naturalWidth,
      H = img.naturalHeight;
    const c = document.createElement('canvas');
    c.width = W;
    c.height = H;
    const cx = c.getContext('2d', { willReadFrequently: true })!;
    cx.drawImage(img, 0, 0);
    const d = cx.getImageData(0, 0, W, H).data;
    const cov = new Float32Array(W * H);
    let x0 = W,
      y0 = H,
      x1 = -1,
      y1 = -1,
      area = 0;
    for (let k = 0; k < W * H; k++) {
      const v = (cov[k] = coverage(d, k * 4));
      if (v < 0.4) continue;
      const x = k % W,
        y = (k / W) | 0;
      x0 = Math.min(x0, x);
      x1 = Math.max(x1, x);
      y0 = Math.min(y0, y);
      y1 = Math.max(y1, y);
      if (v > 0.5) area++;
    }
    if (x1 < x0) throw new Error('logo: no wordmark found');
    x0 = Math.max(0, x0 - 1);
    y0 = Math.max(0, y0 - 1);
    x1 = Math.min(W, x1 + 2);
    y1 = Math.min(H, y1 + 2);
    const cw = x1 - x0,
      ch = y1 - y0;
    aspect = ch / cw;
    crop = document.createElement('canvas');
    crop.width = cw;
    crop.height = ch;
    crop.getContext('2d')!.drawImage(img, x0, y0, cw, ch, 0, 0, cw, ch);

    // Candidates on a hex grid inside the letters, about a quarter more than needed, then thinned evenly to n.
    const g = Math.sqrt(area / (cw * cw) / (n * 1.25 * 0.866));
    const cand: number[] = [];
    let row = 0;
    for (let v = g / 2; v < aspect; v += g * 0.866, row++) {
      for (let u = (row % 2 ? g / 2 : 0) + g / 4; u < 1; u += g) {
        const px = Math.floor(x0 + u * cw),
          py = Math.floor(y0 + v * cw);
        if (px < W && py < H && cov[py * W + px] > 0.5)
          cand.push(u - 0.5, v - aspect / 2);
      }
    }
    const m = cand.length / 2;
    if (!m) throw new Error('logo: no points');
    const pu = new Float32Array(n),
      pv = new Float32Array(n);
    for (let k = 0; k < n; k++) {
      const j =
        m >= n ? Math.floor((k * m) / n) : k < m ? k : Math.floor(rand() * m);
      pu[k] = cand[j * 2];
      pv[k] = cand[j * 2 + 1];
    }
    // Pair by horizontal order: the word unfolds left to right into the peninsula, west to east.
    const idx = () => Array.from({ length: n }, (_, i) => i);
    const text = idx().sort((a, b) => pu[a] - pu[b]);
    const land = idx().sort(
      (a, b) => map[a][0] + map[a][1] * 0.15 - (map[b][0] + map[b][1] * 0.15),
    );
    for (let r = 0; r < n; r++) {
      const i = land[r],
        k = text[r];
      lu[i] = pu[k];
      lv[i] = pv[k];
      ld[i] = clamp(1 - r / n + (rand() - 0.5) * 0.15); // leftmost letters let go first
      lift[i] = 0.35 + rand() * 0.9; // how far towards the camera a point arcs on its way
    }
    buildMark();
    request();
  }

  // The solid wordmark at screen size: the small PNG is upscaled, then its edge re-thresholded so it stays crisp.
  function buildMark() {
    if (!crop || !w) return;
    const W = Math.max(1, Math.round(logoW() * dpr)),
      H = Math.max(1, Math.round(logoW() * aspect * dpr));
    const c = document.createElement('canvas');
    c.width = W;
    c.height = H;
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
      t.width = W;
      t.height = H;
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

  const ready = logoSrc
    ? loadLogo(logoSrc)
    : Promise.reject(new Error('logo: no source'));
  ready.catch(() => {}); // the caller decides what a missing logo means; never an unhandled rejection

  function resize() {
    const nw = window.innerWidth,
      nh = window.innerHeight;
    // Ignore mobile URL-bar height jitter: only a real resize re-lays the canvas.
    if (
      nw === w &&
      (nh === h || (compact() && Math.abs(nh - h) < 100 && nh > 560))
    )
      return;
    w = nw;
    h = nh;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    f = Math.min(h * 1.02, w * 1.25);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    buildMark();
    request();
  }

  // Map plane to world: the map lies back by `tilt` around its centre line (north goes away from the viewer)
  // and turns a little towards the pointer once the opening is over.
  let cosP = 1,
    sinP = 0,
    cosY = 1,
    sinY = 0;
  const v3 = [0, 0, 0];
  function orient() {
    const held = 1 - clamp(state.logo);
    const pitch =
      state.lay *
        (compact() ? 0.385 : 0.55) *
        (1 - smooth(5, 7, state.scene)) *
        (1 - 0.46 * (weight(1) + weight(5))) +
      ptr.y * 0.06 * held;
    const yaw = ptr.x * 0.09 * held;
    cosP = Math.cos(pitch);
    sinP = Math.sin(pitch);
    cosY = Math.cos(yaw);
    sinY = Math.sin(yaw);
  }
  function toWorld(x: number, y: number) {
    const z1 = -y * sinP;
    v3[0] = x * cosY + z1 * sinY;
    v3[1] = y * cosP;
    v3[2] = MAP_Z - x * sinY + z1 * cosY;
    return v3;
  }

  const compact = () => w < 600 || (w < 900 && h > 560);
  const weight = (scene: number) => clamp(1 - Math.abs(state.scene - scene));
  // Same geometry as global.css (--bar-h, --inset, .copy width), so the map and the shapes sit in the middle of the
  // half the text leaves free, and are centred on the area under the header rather than on the whole screen.
  const barH = () => (compact() ? 60 : 72);
  const inset = () => (w >= 1100 ? Math.max(120, w * 0.09) : w * 0.09);
  const column = () => Math.min(w * 0.41, 736);
  const leftCenter = () => inset() + column() / 2;
  const rightCenter = () => w - inset() - column() / 2;

  function camera() {
    const wide = !compact();
    const focus = weight(1) + weight(5);
    const center = clamp(state.scene - 6);
    let mx = (-(rightCenter() - w / 2) * MAP_Z) / f,
      my = (-(barH() / 2) * MAP_Z) / f,
      mz = 0;
    if (!wide) {
      const s = (h * 0.36) / (2 * MAP_HALF_H * cosP);
      mx = 0;
      mz = MAP_Z - f / s;
      my = (h * 0.24) / s;
    }
    const [nx, ny, nz] = toWorld(...places.novara);
    // Keep the entire coastline to the right as the hero title arrives.
    if (wide) {
      mz = Math.min(0, MAP_Z - f / (0.225 * w)) * state.lay;
      mx *= (MAP_Z - mz) / MAP_Z;
      my *= (MAP_Z - mz) / MAP_Z;
    }
    const dz = f / Math.min(w * (wide ? 0.69 : 1.05), h * (wide ? 1.2 : 0.73));
    const fx = nx - ((wide ? rightCenter() - w / 2 : 0) * dz) / f;
    const fy = ny + ((wide ? -barH() / 2 : h * 0.24) * dz) / f;
    const scale = Math.min(h * 0.32, w * 0.4);
    return {
      x: lerp(lerp(mx, fx, focus), 0, center) + Math.sin(now * 0.00021) * 0.014,
      y: lerp(lerp(my, fy, focus), 0, center) + Math.cos(now * 0.00017) * 0.01,
      z: lerp(lerp(mz, nz - dz, focus), MAP_Z - f / scale, center),
    };
  }

  function strokeBuckets(
    segs: number[][],
    color: string,
    width: number,
    scale = 1,
  ) {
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

  // Give every dot a permanent address in the weave, on a service plane and in a traffic stream.
  const hot = new Float32Array(n);
  const columns = Math.round(Math.sqrt(n / layers));
  const points = map.map((_, i) => {
    const layer = Math.floor((i * layers) / n);
    const start = Math.ceil((layer * n) / layers);
    const count = Math.ceil(((layer + 1) * n) / layers) - start;
    const j = i - start;
    const row = Math.floor(j / columns);
    return {
      layer,
      j,
      count,
      distance: Math.hypot(
        map[i][0] - places.novara[0],
        map[i][1] - places.novara[1],
      ),
      u: (j % columns) / (columns - 1) - 0.5,
      v: row / Math.floor((count - 1) / columns) - 0.5,
      angle: (i / n) * Math.PI * 4,
      strand: i < n / 2 ? -1 : 1,
    };
  });

  function draw(t: number) {
    frame = 0;
    const dt = last ? Math.min(0.05, (t - last) / 1000) : 0;
    last = t;
    now = t;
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
      const lh = lw * aspect,
        k = 0.97 + 0.03 * state.mark; // settles from a hair smaller as it appears
      ctx.save();
      ctx.translate(w / 2, h / 2);
      ctx.scale(k, k);
      ctx.globalAlpha = state.mark * state.tint * 0.9;
      ctx.drawImage(markGrey, -lw / 2, -lh / 2, lw, lh);
      ctx.globalAlpha = state.mark * (1 - state.tint);
      ctx.drawImage(markOrange, -lw / 2, -lh / 2, lw, lh);
      ctx.restore();
    }

    const ring = weight(2),
      stack = weight(3),
      wave = weight(4);
    const shape = ring + stack + wave;
    const narrow = compact();
    const cx = narrow
      ? w * 0.5
      : lerp(leftCenter(), rightCenter(), smooth(3.2, 3.8, state.scene));
    const cy = narrow ? h * 0.258 : (h + barH()) / 2;
    const size = narrow
      ? Math.min(h * 0.287, w * 0.7)
      : Math.min(w * 0.39, h * 0.58);
    const phase = now * 0.00036;
    const rotation =
      0.72 +
      0.45 * (state.service / layers) +
      0.12 * ptr.x +
      0.05 * Math.sin(phase);
    const ca = Math.cos(rotation),
      sn = Math.sin(rotation);
    const lastLayer = layers - 1;
    const active = Math.min(lastLayer, Math.floor(state.service));
    const origin = weight(1);
    const pulse = (now * 0.00017) % 0.75;
    const settled = clamp(state.scene - 6);
    const dim = 0.7 + 0.25 * settled - 0.34 * (origin + weight(5));
    const sweep = state.service - active;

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
      if (dz < 0.05) {
        sa[i] = 0;
        continue;
      }
      const s = f / dz;
      sx[i] = w / 2 + (x - cam.x) * s;
      sy[i] = h / 2 + (y - cam.y) * s;
      sr[i] = clamp(0.0055 * s, 0.6, 10);
      // Haze: the far side of the tilted map fades, which is most of what reads as depth.
      sa[i] = state.dots * (1 - 0.55 * band(dz, 2.4, 4.4)) * lerp(dim, 1, l);
      if (state.lay > 0) {
        const edge = narrow
          ? 1 - smooth(0.39, 0.435, sy[i] / h)
          : smooth(0.5, 0.56, sx[i] / w);
        if (narrow) sr[i] = Math.max(sr[i], 1.12 * state.lay);
        sa[i] *= lerp(1, edge, state.lay * (1 - settled));
      }

      const pulseLight =
        origin * (1 - smooth(0, 0.055, Math.abs(points[i].distance - pulse)));
      hot[i] = pulseLight;
      sa[i] = Math.min(1, sa[i] * (1 + 1.8 * pulseLight));
      if (!shape) continue;
      const { layer, j, count, u, v, angle, strand } = points[i];
      let px = 0,
        py = 0,
        depth = 0;
      if (ring) {
        // Two inclined loops pass through each other. Each point winds around its loop's axis.
        const a = angle + phase * 0.42 + ptr.x * 0.2;
        const b = angle * 9 + phase + i * 2.4;
        const radius = 0.32 + 0.054 * Math.cos(b);
        const x = 0.195 * strand + radius * Math.cos(a);
        const y = radius * Math.sin(a);
        const z = 0.057 * Math.sin(b);
        const dy = y * 0.74 - strand * z * 0.68;
        px += ring * (x * 0.81 + dy * 0.58) * (narrow ? 1 : 0.84);
        py += ring * (dy * 0.81 - x * 0.58);
        depth += ring * (strand * y * 0.68 + z * 0.74);
        hot[i] += strand > 0 ? ring : 0;
      }
      if (stack) {
        const z = u * sn + v * ca;
        const highlight = layer === active ? 1 : 0;
        const scan = highlight * Math.exp(-65 * (sweep - u - 0.5) ** 2);
        px += stack * (u * ca - v * sn) * 0.63;
        py += stack * ((layer / lastLayer - 0.5) * 0.79 + z * 0.22);
        depth += stack * (z * 0.16 + 0.075 * scan);
        hot[i] += stack * highlight;
      }
      if (wave) {
        const t = j / (count - 1);
        const a = t * 7.5 - phase * 1.6 + layer * 0.46;
        px += wave * (t - 0.5) * 1.03;
        py += wave * (0.215 * Math.sin(a) + (layer / lastLayer - 0.5) * 0.34);
        depth += wave * 0.24 * Math.cos(a) * Math.sin(Math.PI * t);
        hot[i] +=
          wave *
          (layer === lastLayer
            ? 1
            : 0.85 *
              Math.pow(0.5 + 0.5 * Math.cos(12 * t - phase * 5 + layer), 10));
      }
      const perspective = 1 / (1 - depth);
      const arc = Math.sin(Math.PI * shape) * lift[i];
      sx[i] =
        lerp(sx[i], cx, shape) +
        size * (px * perspective + arc * 0.13 * Math.cos(angle));
      sy[i] =
        lerp(sy[i], cy, shape) +
        size * (py * perspective + arc * 0.24 * Math.sin(angle));
      const lit = layer === active ? 1 : layer < active ? 0.69 : 0.26;
      sa[i] = clamp(
        sa[i] * (1 - shape) +
          (0.78 * ring + lit * stack + 0.81 * wave) * perspective,
      );
      if (!narrow && shape < 1) {
        const clear =
          ring > 0.5
            ? 1 - smooth(0.43, 0.5, sx[i] / w)
            : smooth(0.5, 0.57, sx[i] / w);
        sa[i] *= lerp(
          1,
          clear,
          1 - smooth(0.1, 0.46, Math.min(shape, 1 - shape)),
        );
      }
      sr[i] = lerp(sr[i], clamp(size * 0.0045, 1.25, 3.5) * perspective, shape);
    }

    // Base links, alpha-bucketed so the canvas strokes a handful of paths instead of hundreds.
    // A link forms only once both ends have landed, or links between points in flight stretch across the screen.
    const BUCKETS = 8;
    const segs: number[][] = Array.from({ length: BUCKETS }, () => []);
    for (let k = 0; k < links.length; k += 2) {
      const i = links[k],
        j = links[k + 1];
      const a =
        (1 - smooth(0, 0.18, shape)) *
        Math.min(sa[i], sa[j]) *
        0.45 *
        (1 - band(Math.max(sl[i], sl[j]), 0, 0.08));
      if (a < 0.03) continue;
      segs[Math.min(BUCKETS - 1, Math.floor((a / 0.45) * BUCKETS))].push(
        sx[i],
        sy[i],
        sx[j],
        sy[j],
      );
    }
    strokeBuckets(segs, INK, 1, 0.45);

    // Only join neighbours once the new surface has taken shape.
    const wire = smooth(0.76, 1, Math.max(stack, wave));
    if (wire > 0) {
      for (let k = 0; k < layers; k++) {
        const start = Math.ceil((k * n) / layers);
        const end = start + points[start].count;
        const highlight = k === active;
        ctx.beginPath();
        for (let i = start; i < end; i++) {
          const { j } = points[i];
          if (j && (wave > 0.5 || j % columns)) {
            ctx.moveTo(sx[i - 1], sy[i - 1]);
            ctx.lineTo(sx[i], sy[i]);
          }
          if (stack > 0.5 && j >= columns) {
            ctx.moveTo(sx[i - columns], sy[i - columns]);
            ctx.lineTo(sx[i], sy[i]);
          }
        }
        ctx.strokeStyle = `rgb(${highlight ? ORANGE : INK})`;
        ctx.lineWidth = highlight ? 1.35 : 0.8;
        ctx.globalAlpha = wire * (highlight ? 0.65 : k < active ? 0.27 : 0.11);
        ctx.stroke();
      }
    }
    for (let i = 0; i < n; i++) {
      if (sa[i] < 0.02) continue;
      const r = sr[i];
      ctx.globalAlpha = sa[i];
      const heat = clamp(hot[i]);
      ctx.fillStyle =
        heat === 0
          ? `rgb(${INK})`
          : heat === 1
            ? `rgb(${ORANGE})`
            : `rgb(${108 + 147 * heat},${108 - 6 * heat},${108 - 108 * heat})`; // INK to ORANGE
      if (r < 1.4) ctx.fillRect(sx[i] - r, sy[i] - r, r * 2, r * 2);
      else {
        ctx.beginPath();
        ctx.arc(sx[i], sy[i], r, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.globalAlpha = 1;

    // Traffic.
    const live =
      0.35 *
      (1 - state.logo) *
      state.dots *
      (1 - smooth(0, 0.15, shape)) *
      (1 - settled);
    if (live > 0.01) {
      const count = Math.round(PK * clamp(live));
      const speed = 1.2 + 2.4 * live;
      ctx.strokeStyle = `rgb(${INK})`;
      ctx.fillStyle = `rgb(${INK})`;
      ctx.lineWidth = 1.5;
      for (let k = 0; k < PK; k++) {
        pkT[k] += pkV[k] * dt * speed;
        while (pkT[k] >= 1) {
          pkT[k] -= 1;
          hop(k, pkB[k], pkA[k]);
        }
        if (k >= count) continue;
        const i = pkA[k],
          j = pkB[k];
        if (sa[i] < 0.2 || sa[j] < 0.2 || sl[i] > 0 || sl[j] > 0) continue;
        const p = pkT[k],
          q = Math.max(0, p - 0.45);
        const x = lerp(sx[i], sx[j], p),
          y = lerp(sy[i], sy[j], p);
        ctx.globalAlpha = 0.45 * live;
        ctx.beginPath();
        ctx.moveTo(lerp(sx[i], sx[j], q), lerp(sy[i], sy[j], q));
        ctx.lineTo(x, y);
        ctx.stroke();
        ctx.globalAlpha = 0.95 * live;
        const r = Math.max(1.2, (sr[i] + sr[j]) * 0.5);
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    }

    drawPlaces(cam, (1 - shape) * (1 - settled));
    if (state.dots > 0) request();
  }

  function screenOf(p: Vec2, cam: { x: number; y: number; z: number }): Vec2 {
    const [x, y, z] = toWorld(p[0], p[1]);
    const s = f / Math.max(0.05, z - cam.z);
    return [w / 2 + (x - cam.x) * s, h / 2 + (y - cam.y) * s];
  }

  function drawPlaces(
    cam: { x: number; y: number; z: number },
    visible: number,
  ) {
    const [ax, ay] = screenOf(places.novara, cam);
    const landed = (1 - clamp(state.logo)) * visible;
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = `rgb(${ORANGE})`;
    ctx.fillStyle = `rgb(${ORANGE})`;
    const route = smooth(0.35, 0.97, weight(5));
    const label = (key: PlaceKey, x: number, y: number, opacity: number) => {
      const el = labelEls.get(key);
      if (!el) return;
      el.style.opacity = String(opacity);
      el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
    };
    for (const city of ['milano', 'torino'] as const) {
      const [x, y] = screenOf(places[city], cam);
      ctx.globalAlpha = route;
      ctx.beginPath();
      ctx.moveTo(ax, ay);
      ctx.quadraticCurveTo((ax + x) / 2, ay - Math.abs(x - ax) * 0.54, x, y);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(x, y, 4, 0, Math.PI * 2);
      ctx.fill();
      label(city, x, y, route);
    }

    // Novara: the hub, with a ring that opens as it lights and breathes while the network is live.
    const ring = ease(clamp(state.hub)) * landed;
    if (ring > 0) {
      const breath = (0.5 + 0.5 * Math.sin(now * 0.0022)) * 5;
      ctx.globalAlpha = ring;
      ctx.beginPath();
      ctx.arc(ax, ay, 5.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = ring * (0.75 - 0.35 * (breath / 5));
      ctx.beginPath();
      ctx.arc(ax, ay, 6 + 16 * ring + breath, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;

    label('novara', ax, ay, ring);
  }

  function request() {
    if (!frame && !signal.aborted) frame = requestAnimationFrame(draw);
  }

  function set(next: Partial<WorldState>) {
    let changed = false;
    for (const k in next) {
      const key = k as keyof WorldState;
      if (next[key] !== undefined && Math.abs(next[key]! - state[key]) > 1e-4) {
        state[key] = next[key]!;
        changed = true;
      }
    }
    if (changed) request();
  }

  signal.addEventListener('abort', () => cancelAnimationFrame(frame));
  window.addEventListener('resize', resize, { signal });
  if (pointer) {
    window.addEventListener(
      'pointermove',
      (e) => {
        ptr.tx = (e.clientX / w) * 2 - 1;
        ptr.ty = (e.clientY / h) * 2 - 1;
        request();
      },
      { passive: true, signal },
    );
  }
  resize();

  return { set, ready };
}
