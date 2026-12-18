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
    const gap = 1 - smooth(0, 1, t);
    // Square on the row and at full screen, softly rounded in between.
    const radius = 28 * Math.sin(Math.PI * t);
    surface.style.clipPath = `inset(${top * gap}px ${(width - right) * gap}px ${(height - bottom) * gap}px ${left * gap}px round ${radius}px)`;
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
