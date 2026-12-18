function smooth(from: number, to: number, value: number) {
  const t = Math.max(0, Math.min(1, (value - from) / (to - from)));
  return t * t * (3 - 2 * t);
}

// The dialog is revealed from its row outwards. Only its clip moves, so the text
// never stretches and focus and scroll position survive, even closing mid-read.
export function genie(sheet: HTMLDialogElement, row: HTMLButtonElement) {
  const { top, right, bottom, left } = row.getBoundingClientRect();
  const { width, height } = sheet.getBoundingClientRect();
  const surface = sheet.querySelector<HTMLElement>('.sheet-window')!;
  const content = sheet.querySelector<HTMLElement>('.sheet-content')!;

  function draw(t: number) {
    // The edge with more room to travel leaves slightly ahead of the other.
    const lead = smooth(0, 0.95, t);
    const tail = smooth(0.05, 1, t);
    const [a, b] = top + bottom >= height ? [lead, tail] : [tail, lead];
    const y1 = top * (1 - a);
    const y2 = bottom + (height - bottom) * b;
    surface.style.clipPath = `polygon(${left * (1 - a)}px ${y1}px, ${right + (width - right) * a}px ${y1}px, ${right + (width - right) * b}px ${y2}px, ${left * (1 - b)}px ${y2}px)`;
    surface.style.opacity = String(smooth(0, 0.18, t));
    content.style.opacity = String(smooth(0.3, 0.75, t));
    sheet.style.setProperty('--shade', String(smooth(0.04, 0.5, t)));
  }

  let frame = 0;
  let progress = 1;
  function play(opening: boolean, done: () => void) {
    cancelAnimationFrame(frame);
    const start = opening ? 0 : progress;
    const time = performance.now();
    const tick = (now: number) => {
      const t = start + Math.max(0, now - time) / (opening ? 600 : -500);
      if (opening ? t >= 1 : t <= 0) {
        surface.style.clipPath = surface.style.opacity = '';
        content.style.opacity = '';
        sheet.style.removeProperty('--shade');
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
