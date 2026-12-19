// Expand the glass from the trigger, bringing the text in as the panel settles.
export function genie(sheet: HTMLDialogElement, row: HTMLButtonElement) {
  const surface = sheet.querySelector<HTMLElement>('.sheet-window')!;
  const content = sheet.querySelector<HTMLElement>('.sheet-content')!;
  const from = row.getBoundingClientRect();
  const to = surface.getBoundingClientRect();
  const x = from.left - to.left + (from.width - to.width) / 2;
  const y = from.top - to.top + (from.height - to.height) / 2;
  const origin = `translate(${x}px, ${y}px) scale(${from.width / to.width}, ${from.height / to.height})`;
  const timing = { duration: 480, fill: 'backwards' } as const;
  const hidden = { opacity: 0, transform: 'translateY(12px)' };
  const animations = [
    surface.animate([{ transform: origin }, { transform: 'none' }], {
      ...timing,
      easing: 'cubic-bezier(.22, .85, .25, 1)',
    }),
    sheet.animate([{ opacity: 0 }, { opacity: 1, offset: 0.6 }], timing),
    content.animate(
      [hidden, { ...hidden, offset: 0.32 }, { opacity: 1, transform: 'none' }],
      timing,
    ),
  ];

  let started = false;
  return (opening: boolean, done: () => void) => {
    animations[0].onfinish = () => {
      animations.forEach((animation) => animation.cancel());
      done();
    };
    if (!opening) {
      for (const animation of animations) {
        if (!started) animation.currentTime = timing.duration;
        animation.playbackRate = -1.4;
      }
    }
    started = true;
  };
}
