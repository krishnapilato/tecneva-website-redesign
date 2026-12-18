// Dot-matrix map of Italy for the network world.
// Outlines are hand-simplified coastline and border points (lon, lat): coarse on purpose,
// a dot grid hides anything finer. shortcut: no islands besides Sicily and Sardinia; add Elba etc. only if the map is ever shown large.

export type LonLat = readonly [number, number];
export type Vec2 = [number, number];

const MAINLAND: LonLat[] = [
  [7.53, 43.79],
  [8.03, 43.88],
  [8.48, 44.31],
  [8.93, 44.41],
  [9.39, 44.27],
  [9.83, 44.1],
  [10.25, 43.87],
  [10.31, 43.55],
  [10.5, 42.93],
  [11.0, 42.65],
  [11.1, 42.4],
  [11.8, 42.09],
  [12.23, 41.77],
  [12.63, 41.45],
  [13.05, 41.22],
  [13.57, 41.21],
  [14.25, 40.84],
  [14.33, 40.57],
  [14.76, 40.68],
  [14.91, 40.25],
  [15.63, 40.07],
  [16.04, 39.36],
  [16.2, 38.9],
  [15.83, 38.62],
  [15.72, 38.25],
  [15.65, 38.11],
  [16.06, 37.92],
  [16.55, 38.69],
  [17.1, 38.9],
  [17.13, 39.08],
  [17.15, 39.38],
  [16.5, 39.72],
  [17.24, 40.47],
  [17.9, 40.25],
  [17.99, 40.06],
  [18.36, 39.8],
  [18.49, 40.15],
  [17.94, 40.64],
  [17.3, 40.95],
  [16.87, 41.13],
  [16.28, 41.32],
  [15.92, 41.63],
  [16.05, 41.7],
  [16.18, 41.88],
  [15.88, 41.93],
  [15.35, 41.9],
  [14.99, 42.0],
  [14.71, 42.11],
  [14.21, 42.46],
  [13.96, 42.75],
  [13.89, 42.95],
  [13.8, 43.18],
  [13.62, 43.55],
  [13.22, 43.72],
  [12.91, 43.91],
  [12.57, 44.06],
  [12.4, 44.2],
  [12.28, 44.42],
  [12.55, 44.95],
  [12.28, 45.22],
  [12.34, 45.44],
  [12.9, 45.6],
  [13.4, 45.7],
  [13.77, 45.65],
  [13.62, 45.94],
  [13.55, 46.35],
  [13.58, 46.52],
  [12.9, 46.62],
  [12.45, 46.68],
  [12.18, 47.09],
  [11.51, 47.0],
  [11.1, 46.9],
  [10.47, 46.84],
  [10.4, 46.6],
  [10.15, 46.4],
  [9.45, 46.5],
  [9.0, 46.1],
  [8.85, 45.85],
  [8.7, 46.1],
  [8.45, 46.45],
  [8.0, 46.25],
  [7.86, 45.92],
  [6.87, 45.83],
  [6.88, 45.68],
  [6.95, 45.23],
  [6.72, 44.93],
  [6.88, 44.42],
  [7.65, 44.15],
];

const SICILY: LonLat[] = [
  [15.65, 38.27],
  [15.24, 38.22],
  [14.75, 38.16],
  [14.02, 38.04],
  [13.36, 38.12],
  [12.73, 38.18],
  [12.51, 38.02],
  [12.44, 37.8],
  [12.59, 37.65],
  [13.08, 37.5],
  [13.58, 37.29],
  [13.94, 37.1],
  [14.25, 37.06],
  [14.85, 36.72],
  [15.13, 36.69],
  [15.29, 37.07],
  [15.22, 37.23],
  [15.09, 37.5],
  [15.29, 37.85],
  [15.55, 38.19],
];

const SARDINIA: LonLat[] = [
  [9.14, 41.24],
  [9.38, 41.18],
  [9.5, 40.92],
  [9.83, 40.53],
  [9.72, 40.38],
  [9.71, 39.93],
  [9.62, 39.3],
  [9.52, 39.1],
  [9.11, 39.21],
  [9.0, 38.97],
  [8.64, 38.87],
  [8.4, 39.0],
  [8.45, 39.45],
  [8.5, 39.9],
  [8.38, 40.04],
  [8.48, 40.3],
  [8.16, 40.56],
  [8.22, 40.94],
  [8.4, 40.84],
  [8.71, 40.91],
  [8.87, 41.01],
];

// Places Tecneva is verifiably tied to: registered office, and the work locations of its open positions.
// shortcut: only publicly verified places; add the cities where consultants work once the client confirms them.
export const PLACES = {
  novara: [8.62, 45.45],
  milano: [9.19, 45.46],
  torino: [7.68, 45.07],
} as const satisfies Record<string, LonLat>;

const LON_MIN = 6.6;
const LON_MAX = 18.6;
const LAT_MIN = 36.6;
const LAT_MAX = 47.1;
const K = Math.cos((42 * Math.PI) / 180); // equirectangular, corrected at Italy's mid latitude
const SPAN_X = (LON_MAX - LON_MIN) * K;
const SPAN_Y = LAT_MAX - LAT_MIN;

/** Half-height of the map in map units (the map spans x -1..1, y -MAP_HALF_H..MAP_HALF_H, y down). */
export const MAP_HALF_H = SPAN_Y / SPAN_X;

export function project([lon, lat]: LonLat): Vec2 {
  return [
    (((lon - LON_MIN) * K) / SPAN_X) * 2 - 1,
    (((LAT_MAX - lat) / SPAN_Y) * 2 - 1) * MAP_HALF_H,
  ];
}

function inside([x, y]: Vec2, poly: Vec2[]): boolean {
  let hit = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i];
    const [xj, yj] = poly[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi)
      hit = !hit;
  }
  return hit;
}

const POLYGONS = [MAINLAND, SICILY, SARDINIA].map((p) => p.map(project));

function isInItaly(p: Vec2): boolean {
  return POLYGONS.some((poly) => inside(p, poly));
}

/** Hex-offset grid of points inside Italy, `spacing` in map units. */
export function italyDots(spacing: number): Vec2[] {
  const dots: Vec2[] = [];
  let row = 0;
  for (let y = -MAP_HALF_H; y <= MAP_HALF_H; y += spacing * 0.866, row++) {
    for (let x = -1 + (row % 2 ? spacing / 2 : 0); x <= 1; x += spacing) {
      if (isInItaly([x, y])) dots.push([x, y]);
    }
  }
  return dots;
}
