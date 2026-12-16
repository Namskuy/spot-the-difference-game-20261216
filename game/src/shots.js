// Screenshot poses (?shot=cover|levels|endless|win): real game states,
// arranged deterministically so the maker can photograph the hunt at its best.
export function applyShotPose(pose, api) {
  if (!pose) return;
  const { state, refs, startHunt, openAlbum, finishHunt, updateHud, currentTitleLine, showMessage } = api;
  if (pose === 'cover') {
    state.galleryIndex = 3; // Istanbul Bazaar, the richest gallery
    startHunt('campaign');
    const run = state.run;
    run.foundIds = run.diffs.slice(0, 4).map((diff) => diff.id);
    run.foundIds.forEach((id) => state.foundAt.set(id, performance.now() - 5000));
    run.score = 1450; run.combo = 4; run.bestCombo = 4;
    run.timeLeft = 132; run.hintsLeft = 2;
    state.lamp = { x: 300, y: 308, panel: 1 };
    showMessage(refs, 'Restored! saffron mound becomes paprika red. +400 · 6 left. The UV lamp never lies.');
  } else if (pose === 'levels') {
    state.album = state.album.map((entry, i) => ({
      stars: i < 3 ? 3 - (i % 2) : i === 3 ? 2 : 0,
      bestScore: 1200 + i * 140,
    }));
    openAlbum();
  } else if (pose === 'endless') {
    state.endlessSeed = 4213;
    state.endlessLevel = 3;
    startHunt('endless');
    const run = state.run;
    run.foundIds = run.diffs.slice(0, 2).map((diff) => diff.id);
    run.foundIds.forEach((id) => state.foundAt.set(id, performance.now() - 5000));
    run.score = 700; run.combo = 2; run.timeLeft = 148; run.hintsLeft = 2;
    run.hintTargetId = run.diffs[2].id;
    state.lamp = { x: run.diffs[2].x, y: run.diffs[2].y, panel: 1 };
    showMessage(refs, 'The curator whispers: “Check the pulsing quadrant…” Endless seed 4213.');
  } else if (pose === 'win') {
    state.galleryIndex = 2; // Paris Café Terrace
    startHunt('campaign');
    const run = state.run;
    run.foundIds = run.diffs.map((diff) => diff.id);
    run.foundIds.forEach((id) => state.foundAt.set(id, performance.now() - 5000));
    run.score = 3280; run.combo = 8; run.bestCombo = 8;
    run.timeLeft = 64; run.status = 'won';
    state.lamp = { x: 300, y: 280, panel: 1 };
    finishHunt();
  }
  updateHud(refs, state.run, currentTitleLine());
}
