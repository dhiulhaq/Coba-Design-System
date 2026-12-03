kit.score(function (S, T) {
  const R = T.reveal;
  S.tempo(120, { t0: R + 0.55 });                       // the bar line lands on the rays at 2.55 s
  S.program('pad', 'pad', { rev: 0.6 }); S.program('mallet', 'marimba', { rev: 0.3 }); S.program('glock', 'glock', { rev: 0.4 });
  S.program('keys', 'ep', { rev: 0.4 }); S.program('bass', 'bass');
  S.chord('pad', ['D3', 'A3', 'F#4'], { t: R, dur: 2.6, vel: 26 });
  S.fx('sparkle', R, { vel: 40 });
  S.fx('whoosh', R + 0.12, { dur: 0.6, vel: 45 });
  S.fx('ding', R + 0.8, { vel: 55 });
  [['D5', 0.83], ['F#5', 1.06], ['A5', 1.2], ['B5', 1.34], ['D6', 1.48]].forEach(([p, at]) => {
    S.note('mallet', p, { t: R + at, dur: 0.3, vel: 70 });
    S.fx('thud', R + at, { vel: 22 });
  });
  [['A5', 1.42], ['B5', 1.54], ['C#6', 1.66], ['D6', 1.78]].forEach(([p, at]) => {
    S.fx('pop', R + at, { vel: 60 });
    S.note('glock', p, { t: R + at, dur: 0.3, vel: 50 });
  });
  S.ticks([2.05, 2.14, 2.23, 2.32].map((x) => R + x), { vel: 45 });
  S.fx('revswell', R + 2.55, { dur: 0.6, vel: 40 });
  S.chord('keys', ['D4', 'F#4', 'A4', 'D5'], { t: R + 2.55, dur: 3.2, vel: 82 });
  S.chord('pad', ['D3', 'A3', 'D4', 'F#4'], { t: R + 2.55, dur: 3.4, vel: 50 });
  S.note('bass', 'D2', { t: R + 2.55, dur: 2.5, vel: 78 });
  S.drum('kick', { t: R + 2.55, vel: 80 });
  S.fx('chime', R + 2.58, { vel: 70 });
  S.fx('sparkle', R + 2.7, { vel: 55 });
  S.drums({ hat: '.x.x.x.x', shaker: 'xxxxxxxx' }, { from: 4, repeat: 1 });
  S.note('glock', 'A5', { t: R + 4.05, dur: 0.6, vel: 40 }); S.note('glock', 'D6', { t: R + 4.3, dur: 1.2, vel: 44 });
  S.master({ gain: -6, fadeOut: 0.8 });
});
