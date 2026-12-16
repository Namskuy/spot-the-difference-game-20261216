// Mouse and keyboard: the UV lamp follows the pointer, mirrored on both
// panels; arrows/WASD move the same lamp for keyboard-only restorers.
export function panelCoordinates(event, canvas) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * canvas.width,
    y: ((event.clientY - rect.top) / rect.height) * canvas.height,
  };
}

export function bindInput(panels, handlers) {
  panels.forEach((canvas, panelIndex) => {
    canvas.addEventListener('pointermove', (event) => {
      handlers.onAim(panelCoordinates(event, canvas), panelIndex);
    });
    canvas.addEventListener('pointerdown', (event) => {
      canvas.focus();
      handlers.onMark(panelCoordinates(event, canvas), panelIndex);
    });
  });
  window.addEventListener('keydown', (event) => {
    const key = event.key.toLowerCase();
    const step = event.shiftKey ? 42 : 16;
    const moves = {
      arrowleft: [-step, 0], a: [-step, 0],
      arrowright: [step, 0], d: [step, 0],
      arrowup: [0, -step], w: [0, -step],
      arrowdown: [0, step], s: [0, step],
    };
    if (moves[key]) {
      event.preventDefault();
      handlers.onNudge(moves[key][0], moves[key][1]);
    } else if (key === 'enter' || key === ' ') {
      event.preventDefault();
      handlers.onMarkKeyboard();
    } else if (key === 'h') handlers.onHint();
    else if (key === 'p') handlers.onPause();
    else if (key === 'r') handlers.onRestart();
    else if (key === 'm') handlers.onMute();
    else if (key === 'tab') { event.preventDefault(); handlers.onSwitchPanel(); }
    else if (/^[1-8]$/.test(key)) handlers.onGalleryKey(Number(key) - 1);
  });
}
