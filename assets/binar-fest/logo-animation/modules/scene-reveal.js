const { seg, lerp, eo, ei, eio, eob, clamp01 } = kit;
// When each part arrives, in seconds.
const DROP = { B: 0.55, i: 0.78, n: 0.92, a: 1.06, r: 1.2 };
const POP = { F: 1.4, e: 1.52, s: 1.64, t: 1.76 };
const SLIDE = { d2a: 2.05, d0: 2.14, d2b: 2.23, d6: 2.32 };
const RAY = { rayL: 2.55, rayM: 2.62, rayR: 2.69 };
const RAYPV = { rayL: [1, 1], rayM: [0.5, 1], rayR: [0, 1] };
kit.scene('reveal', {
  init(kit) {
    this.dust = W.dust(kit, 'reveal-dust', 14);
    const keys = ['F', 'e', 's', 't', 'B', 'i', 'n', 'a', 'r', 'd2a', 'd0', 'd2b', 'd6', 'rayL', 'rayM', 'rayR', 'star'];
    kit.stage.append(kit.h('<div class="ground">' +
      '<svg class="art reveal-back" viewBox="0 0 1920 1080">' + this.dust.markup + '</svg>' +
      '<svg class="art reveal-cam" viewBox="0 0 1920 1080"><g class="reveal-logo" transform="translate(422 178) scale(4.2)">' + W.logo('reveal', keys) + '</g></svg></div>'));
    const q = (s) => kit.stage.querySelector(s);
    this.dust.bind(q('.reveal-dust'));
    this.cam = q('.reveal-cam');
    this.cam.style.transformOrigin = '960px 540px';
    this.back = q('.reveal-back');
    this.back.style.transformOrigin = '960px 540px';
    this.parts = {};
    for (const k of keys) {
      const fx = RAYPV[k] ? RAYPV[k][0] : 0.5, fy = RAYPV[k] ? RAYPV[k][1] : (k === 'star' ? 0.5 : 1);
      this.parts[k] = { el: q('.reveal-' + k), pv: W.pivot(k, fx, fy) };
    }
  },
  render(t) {
    const P = this.parts;
    const push = eio(seg(t, 0, 6));
    this.cam.style.transform = 'scale(' + lerp(0.975, 1.03, push).toFixed(4) + ')';
    this.back.style.transform = 'scale(' + lerp(1, 1.012, push).toFixed(4) + ')';
    this.dust.render(t, eob, seg);

    // The star: big and twinkling in the middle, then an arc into its place over the i.
    const fl = eio(seg(t, 0.1, 0.78)), land = Math.max(0, t - 0.78), burst = Math.sin(Math.PI * seg(t, 2.5, 2.95));
    let ss = lerp(4.4, 1, eo(fl)) * (1 + 0.05 * Math.sin(t * 6.2) * (1 - fl));
    if (land > 0) ss *= 1 + 0.28 * Math.exp(-6 * land) * Math.sin(13 * land);
    ss *= 1 + 0.5 * burst;
    const srot = lerp(-20, 360, fl) + 8 * Math.sin(2 * Math.PI * t / 3) + 90 * eio(seg(t, 2.5, 3.0));
    W.pose(P.star.el, P.star.pv, lerp(52.5, 0, fl), lerp(65.5, 0, fl) - 46 * Math.sin(Math.PI * fl), srot, ss, ss, 1);

    // Binar: each letter drops in, squashes on landing and springs back.
    for (const k in DROP) {
      const t0 = DROP[k], p = seg(t, t0, t0 + 0.28), q = t - t0 - 0.28;
      let dy = -70 * (1 - p * p), sy = 1 + 0.14 * (1 - p), sx = 1 / sy;
      if (q > 0) {
        const sq = 0.2 * Math.exp(-6 * q) * Math.cos(14 * q);
        sy = 1 - sq; sx = 1 + sq * 0.8; dy = -7 * Math.exp(-5 * q) * Math.abs(Math.sin(9 * q));
      }
      W.pose(P[k].el, P[k].pv, 0, dy, 0, sx, sy, t < t0 ? 0 : clamp01(seg(t, t0, t0 + 0.08)));
    }
    // Fest: each letter pops up from its baseline with an overshoot.
    for (const k in POP) {
      const t0 = POP[k], s = seg(t, t0, t0 + 0.45), g = eob(s, 1.8);
      const creep = k === 't' ? 0.012 * Math.sin(2 * Math.PI * (t - t0) / 3) : 0;
      W.pose(P[k].el, P[k].pv, 0, 0, lerp(k === 's' ? 14 : -12, 0, eo(s)), g, g * (1 + creep), s > 0 ? 1 : 0);
    }
    // 2026: digits rise in, left to right.
    for (const k in SLIDE) {
      const p = eo(seg(t, SLIDE[k], SLIDE[k] + 0.4));
      W.pose(P[k].el, P[k].pv, 0, lerp(16, 0, p), 0, 1, 1, p);
    }
    // The three rays shoot out from the star, then glow gently.
    for (const k in RAY) {
      const s = seg(t, RAY[k], RAY[k] + 0.38), g = eob(s, 1.9);
      const glowing = t > 3.2 ? 0.82 + 0.18 * Math.sin(2 * Math.PI * (t - 3.2) / 1.6 + RAY[k] * 4) : 1;
      W.pose(P[k].el, P[k].pv, 0, 0, 0, g, g, Math.min(1, s * 3) * glowing);
    }
  },
});
