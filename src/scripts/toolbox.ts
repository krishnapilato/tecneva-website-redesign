// Paths in model space. Positive z faces the viewer, y points down.
type Vertex = [number, number, number?];
interface Path {
  vertices: Vertex[];
  orange?: boolean;
  fill?: number;
}

function circle(x: number, y: number, r: number, steps = 32): Vertex[] {
  return Array.from({ length: steps + 1 }, (_, i) => {
    const a = (2 * Math.PI * i) / steps;
    return [x + r * Math.cos(a), y + r * Math.sin(a)];
  });
}

function tools(): Vertex[][][] {
  const chip: Vertex[][] = [
    [
      [-13, -13],
      [13, -13],
      [13, 13],
      [-13, 13],
      [-13, -13],
    ],
    [
      [-4, -5],
      [-9, 0],
      [-4, 5],
    ],
    [
      [4, -5],
      [9, 0],
      [4, 5],
    ],
    [
      [2, -7],
      [-2, 7],
    ],
  ];
  for (const sign of [-1, 1]) {
    for (const v of [-9, -3, 3, 9]) {
      chip.push(
        [
          [v, sign * 13],
          [v, sign * 18],
        ],
        [
          [sign * 13, v],
          [sign * 18, v],
        ],
      );
    }
  }
  const gear: Vertex[] = [];
  for (let i = 0; i < 8; i++) {
    for (const [offset, r] of [
      [0, 14],
      [0.12, 18],
      [0.48, 18],
      [0.6, 14],
    ]) {
      const a = ((i + offset) * Math.PI) / 4;
      gear.push([r * Math.cos(a), r * Math.sin(a)]);
    }
  }
  gear.push(gear[0]);
  return [
    // Time & Material
    [
      circle(0, 2, 15),
      [
        [-4, -18],
        [4, -18],
      ],
      [
        [0, -18],
        [0, -13],
      ],
      [
        [11, -9],
        [14, -12],
      ],
      [
        [0, 2],
        [7, 6],
      ],
      [
        [0, 2],
        [0, -9],
      ],
    ],
    // Turnkey solutions
    [
      circle(-8, -8, 10),
      circle(-10, -10, 3, 12),
      [
        [1, -4],
        [17, 12],
        [17, 17],
        [11, 17],
        [11, 12],
        [6, 12],
        [6, 7],
        [-4, 1],
      ],
    ],
    chip,
    [gear, circle(0, 0, 6, 16)],
    // Content editing
    [
      [
        [-17, 17],
        [-14, 6],
        [9, -17],
        [17, -9],
        [-6, 14],
        [-17, 17],
      ],
      [
        [-14, 6],
        [-6, 14],
      ],
      [
        [5, -13],
        [13, -5],
      ],
      [
        [-10, 10],
        [9, -9],
      ],
    ],
    // Network monitoring
    [
      circle(-5, -5, 13),
      [
        [3, 5],
        [15, 17],
        [17, 15],
        [5, 3],
      ],
      [
        [-14, -5],
        [-10, -5],
        [-7, -11],
        [-3, 1],
        [0, -5],
        [4, -5],
      ],
    ],
  ];
}

function tray(): Path[] {
  const paths: Path[] = [
    {
      vertices: [
        [-36, 13, 16],
        [-36, 13, -16],
        [36, 13, -16],
        [36, 13, 16],
        [-36, 13, 16],
      ],
      fill: 0.11,
    },
    {
      vertices: [
        [-36, 13, 16],
        [-34, 36, 14],
        [34, 36, 14],
        [36, 13, 16],
      ],
      fill: 0.045,
    },
    {
      vertices: [
        [36, 13, 16],
        [34, 36, 14],
        [34, 36, -14],
        [36, 13, -16],
      ],
      fill: 0.14,
    },
    {
      vertices: [
        [-19, 17, 16],
        [19, 17, 16],
      ],
    },
    {
      vertices: [
        [36, 17, 16],
        [36, 17, -16],
      ],
    },
    {
      vertices: [
        [-16, -1.5, -6],
        [16, -1.5, -6],
        [16, 1.5, -6],
        [-16, 1.5, -6],
        [-16, -1.5, -6],
      ],
      orange: true,
      fill: 0.7,
    },
  ];
  for (const s of [-1, 1]) {
    const x = s * 36;
    paths.push(
      {
        vertices: [
          [x, 0, -6],
          [s * 16, 0, -6],
        ],
      },
      {
        vertices: [
          [x, 17, 16],
          [s * 25, 17, 16],
        ],
      },
      {
        vertices: [
          [x, 13, -16],
          [x, 0, -10],
          [x, 0, -2],
          [x, 13, 16],
        ],
        fill: 0.1,
      },
      {
        vertices: [
          [s * 19, 13, 17],
          [s * 25, 13, 17],
          [s * 25, 22, 17],
          [s * 19, 22, 17],
          [s * 19, 13, 17],
        ],
        orange: true,
        fill: 0.32,
      },
    );
  }
  return paths;
}

// Keep every corner and subdivide the longest gaps until the mesh uses exactly its share of the map dots.
function mesh(paths: Path[], count: number) {
  const segments = paths.flatMap(({ vertices }, path) =>
    vertices.slice(1).map(([x, y, z = 0], i) => {
      const [a, b, c = 0] = vertices[i];
      return {
        path,
        a,
        b,
        c,
        dx: x - a,
        dy: y - b,
        dz: z - c,
        length: Math.hypot(x - a, y - b, z - c),
        steps: 1,
      };
    }),
  );
  for (let i = segments.length + paths.length; i < count; i++) {
    segments.reduce((a, b) => (a.length / a.steps > b.length / b.steps ? a : b))
      .steps++;
  }
  const dots: { x: number; y: number; z: number; orange: boolean }[] = [];
  const lines = paths.map(({ vertices, orange = false, fill = 0 }, path) => {
    const start = dots.length;
    for (const s of segments) {
      if (s.path !== path) continue;
      for (let i = 0; i < s.steps; i++) {
        const u = i / s.steps;
        dots.push({
          x: s.a + s.dx * u,
          y: s.b + s.dy * u,
          z: s.c + s.dz * u,
          orange,
        });
      }
    }
    const [x, y, z = 0] = vertices[vertices.length - 1];
    dots.push({ x, y, z, orange });
    return { start, end: dots.length, orange, fill };
  });
  return { dots, lines };
}

export function createToolbox(count: number) {
  const toolCount = Math.round(count * 0.2);
  const columns = count > 500 ? 18 : 12;
  const rows = count > 500 ? 4 : 3;
  const box = mesh(tray(), count - toolCount - columns * rows);
  const panel = box.dots.length;
  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < columns; col++) {
      box.dots.push({
        x: 62 * (col / (columns - 1) - 0.5),
        y: 24 + (9 * row) / (rows - 1),
        z: 15,
        orange: false,
      });
    }
  }
  const items = tools().map((paths) =>
    mesh(
      paths.map((vertices) => ({ vertices, orange: true })),
      toolCount,
    ),
  );
  let current = 0,
    progress = 0;
  const x = new Float32Array(count),
    y = new Float32Array(count),
    z = new Float32Array(count);

  function update(
    active: number,
    weight: number,
    dt: number,
    phase: number,
    mouseX: number,
    mouseY: number,
  ) {
    // Only switch the model inside the tray. A fast scroll can skip intermediate tools.
    if (weight < 0.74 || active !== current)
      progress = Math.max(0, progress - dt / 0.16);
    else progress = Math.min(1, progress + dt / 0.37);
    if (!progress) current = active;
    const rise = progress * (2 - progress);
    const yaw = 0.43 + mouseX * 0.17 + 0.05 * Math.sin(phase);
    const pitch = 0.34 + mouseY * 0.09;
    const co = Math.cos(yaw),
      si = Math.sin(yaw),
      cp = Math.cos(pitch),
      sp = Math.sin(pitch);
    box.dots.forEach((v, i) => {
      const depth = v.x * si + v.z * co;
      x[i] = (v.x * co - v.z * si) / 100;
      y[i] = (v.y * cp + depth * sp) / 100;
      z[i] = (depth * cp - v.y * sp) / 420;
    });

    const tilt =
      (1 - rise) * -0.55 +
      (current === 3 ? phase * 0.6 : 0.06 * Math.sin(phase * 2));
    const turn =
      (1 - rise) * 1.1 + mouseX * 0.28 + 0.18 * Math.cos(phase * 1.6);
    const scale = 0.35 + 0.65 * rise;
    const ct = Math.cos(tilt),
      st = Math.sin(tilt),
      cy = Math.cos(turn),
      sy = Math.sin(turn);
    const item = items[current];
    const hand =
      current === 0 ? item.lines[item.lines.length - 1].start : Infinity;
    const tick = phase * 1.6;
    item.dots.forEach((v, j) => {
      const i = box.dots.length + j;
      const vx = j >= hand ? (2 - v.y) * Math.sin(tick) : v.x;
      const vy = j >= hand ? 2 + (v.y - 2) * Math.cos(tick) : v.y;
      const u = (vx * ct - vy * st) * scale;
      x[i] = (u * cy - 3 * (1 - rise)) / 100;
      y[i] =
        ((vx * st + vy * ct) * scale + 16 - rise * (45 + Math.sin(phase * 3))) /
        100;
      z[i] = (u * sy) / 420;
    });
  }

  function draw(
    ctx: CanvasRenderingContext2D,
    sx: Float32Array,
    sy: Float32Array,
    opacity: number,
    size: number,
  ) {
    const paint = (model: typeof box, offset: number, alpha: number) => {
      for (const line of model.lines) {
        ctx.beginPath();
        for (let i = offset + line.start; i < offset + line.end; i++)
          ctx.lineTo(sx[i], sy[i]);
        ctx.strokeStyle = ctx.fillStyle = line.orange ? '#ff6600' : '#6c6c6c';
        if (line.fill) {
          ctx.globalAlpha = alpha * line.fill;
          ctx.fill();
        }
        ctx.lineWidth = Math.max(0.85, size * (offset ? 0.0045 : 0.0026));
        ctx.globalAlpha = alpha * (offset ? 0.92 : 0.65);
        ctx.stroke();
      }
    };
    paint(box, 0, opacity);
    paint(items[current], box.dots.length, opacity * visibility());
    ctx.globalAlpha = 1;
  }
  const visibility = () => Math.min(1, progress * 5);
  const opacity = (i: number) =>
    i < panel ? 0.85 : i < box.dots.length ? 0.28 : visibility();
  return { update, draw, x, y, z, box: box.dots, opacity };
}
