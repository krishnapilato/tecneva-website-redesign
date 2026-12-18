// Distances run from the edge nearest the trigger (0) to the free edge (1).
function smooth(from: number, to: number, value: number) {
  const t = Math.max(0, Math.min(1, (value - from) / (to - from)));
  return t * t * (3 - 2 * t);
}

interface Edge {
  x: number;
  y: number;
  width: number;
}

// Project a horizontal strip onto a trapezoid. Both sides of each seam share
// the same endpoints, so even a line of type spanning two strips bends with it.
function project(a: Edge, b: Edge, width: number, height: number) {
  const ratio = a.width / b.width;
  const skew = (b.x * ratio - a.x) / height;
  const scale = (b.y * ratio - a.y) / height;
  const perspective = (ratio - 1) / height;
  return `matrix3d(${a.width / width},0,0,0,${skew},${scale},0,${perspective},0,0,1,0,${a.x},${a.y},0,1)`;
}

export function genie(sheet: HTMLDialogElement, row: HTMLButtonElement) {
  const anchor = row.getBoundingClientRect();
  const { width, height } = sheet.getBoundingClientRect();
  const down = anchor.top + anchor.height / 2 >= height / 2;
  const count = Math.min(40, Math.ceil(height / 22));
  const offsets = Array.from({ length: count + 1 }, (_, i) =>
    Math.round((i * height) / count),
  );

  // Only the temporary drawing is sliced. The actual dialog keeps its focus,
  // scroll position and accessible controls, including when closing mid-read.
  const content = sheet.querySelector<HTMLElement>('.sheet-content')!;
  const bounds = content.getBoundingClientRect();
  const head = content.querySelector<HTMLElement>('.sheet-head')!;
  const sticky =
    head.getBoundingClientRect().top -
    bounds.top -
    parseFloat(getComputedStyle(content).paddingTop);
  const copy = content.cloneNode(true) as HTMLElement;
  copy.querySelectorAll('[id]').forEach((el) => el.removeAttribute('id'));
  copy.style.left = `${bounds.left}px`;
  copy.style.width = `${bounds.width}px`;
  copy.querySelector<HTMLElement>('.sheet-head')!.style.top = `${sticky}px`;

  const mesh = document.createElement('div');
  mesh.className = 'sheet-genie';
  mesh.inert = true;
  const strips = Array.from({ length: count }, (_, i) => {
    const strip = document.createElement('div');
    // Overlap neighbouring slices slightly so the compressed edges never show gaps.
    const band = offsets[i + 1] - offsets[i];
    strip.style.height = `${band + (i === count - 1 ? 0 : 3)}px`;
    const slice = copy.cloneNode(true) as HTMLElement;
    slice.style.top = `${bounds.top - offsets[i]}px`;
    strip.append(slice);
    mesh.append(strip);
    return strip;
  });
  sheet.append(mesh);
  const originalOpacity = row.style.opacity;

  function draw(t: number) {
    // The free end travels first. Keep the throat at the row until the
    // window has unfurled, then release it to the edge of the viewport.
    const lead = smooth(0, 0.76, t);
    const tail = smooth(0.52, 1, t);
    const pull = lead * (1 - tail);
    const top = anchor.top * (1 - (down ? lead : tail));
    const bottom =
      anchor.bottom + (height - anchor.bottom) * (down ? tail : lead);
    const throat = anchor.width * (1 - 0.62 * pull);
    const left = anchor.left + (anchor.width - throat) / 2;
    let prev: Edge | undefined;
    for (let i = 0; i <= count; i++) {
      const v = offsets[i] / height;
      const distance = smooth(0, 1, down ? 1 - v : v);
      const spread = smooth(0.49 - 0.47 * distance, 1 - 0.44 * distance, t);
      const edge = {
        x: left * (1 - spread),
        y:
          top +
          (bottom - top) * (v + (down ? 1 : -1) * 0.5 * pull * v * (1 - v)),
        width: throat + (width - throat) * spread,
      };
      if (prev) {
        const band = offsets[i] - offsets[i - 1];
        strips[i - 1].style.transform = project(prev, edge, width, band);
      }
      prev = edge;
    }
    const radius = 20 * (1 - smooth(0.78, 1, t));
    strips[0].style.borderRadius = `${radius}px ${radius}px 0 0`;
    strips[count - 1].style.borderRadius = `0 0 ${radius}px ${radius}px`;
    const opacity = smooth(0, 0.18, t);
    mesh.style.opacity = String(opacity);
    row.style.opacity = String(1 - opacity);
    sheet.style.setProperty('--shade', String(smooth(0.04, 0.5, t)));
  }

  let frame = 0;
  let progress = 1;
  function play(opening: boolean, done: () => void) {
    cancelAnimationFrame(frame);
    const start = opening ? 0 : progress;
    const time = performance.now();
    const tick = (now: number) => {
      const t = start + Math.max(0, now - time) / (opening ? 870 : -750);
      if (opening ? t >= 1 : t <= 0) {
        row.style.opacity = originalOpacity;
        sheet.style.removeProperty('--shade');
        mesh.remove();
        done();
        return;
      }
      progress = t;
      draw(t);
      frame = requestAnimationFrame(tick);
    };
    tick(time);
  }
  return play;
}
