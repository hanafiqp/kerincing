// Spring motion for Kerincing icons. Each icon has one preset. A preset
// kicks a few spring "channels" (rotation, x, y, scale) and the springs
// settle back on their own, so motion never looks like a stock wiggle.
//
// Keep preset names in sync with Motions in internal/icon/icon.go.

const REST = { rot: 0, x: 0, y: 0, sx: 1, sy: 1 };

// Each preset returns channel settings: x0 = start offset, v0 = start
// speed, k = stiffness, c = damping, to = target (default = rest).
const presets = {
  // Bell or anything hanging: swings around the pivot.
  swing: () => ({ rot: { v0: 520, k: 160, c: 4.5 } }),
  // Squash, then jump up and land.
  hop: () => ({
    y: { v0: -75, k: 230, c: 10 },
    sy: { x0: 0.8, k: 320, c: 11 },
    sx: { x0: 1.14, k: 320, c: 11 },
  }),
  // Flies off to the right and comes back in from the left.
  dash: () => ({ x: { to: 34, k: 140, c: 16 }, rot: { v0: -90, k: 200, c: 12 } }),
  // Pressed down from the top (desk bell, bed).
  press: () => ({ sy: { x0: 0.7, k: 400, c: 8 }, sx: { x0: 1.16, k: 400, c: 8 } }),
  // Quick tilt back and forth.
  wobble: () => ({ rot: { v0: -420, k: 320, c: 8 } }),
  // Grows from small with an overshoot.
  pop: () => ({ sx: { x0: 0.6, k: 330, c: 10 }, sy: { x0: 0.6, k: 330, c: 10 } }),
  // Turns over like a page.
  flip: () => ({ sx: { x0: -1, k: 170, c: 13 } }),
  // One full turn.
  spin: () => ({ rot: { to: 360, k: 90, c: 13 } }),
  // Falls from above and bounces.
  drop: () => ({ y: { x0: -10, k: 280, c: 8 }, sy: { x0: 1.12, k: 280, c: 9 } }),
};

export const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

/**
 * Play a preset on the <g class="k-motion"> inside svg.
 * onFrame(state) is called every frame (used to move the sound).
 * Returns a promise that resolves when the motion has settled.
 */
export function animate(svg, preset, pivot, { reduced = reducedMotionQuery.matches, onFrame } = {}) {
  const g = svg.querySelector(".k-motion");
  const make = presets[preset];
  if (!g) return Promise.resolve();
  // A new click restarts the motion; the old loop sees it and stops.
  const run = (g.__kRun = (g.__kRun ?? 0) + 1);
  if (!make || reduced) {
    g.removeAttribute("transform");
    return Promise.resolve();
  }

  const conf = make();
  const ch = {};
  for (const [name, c] of Object.entries(conf)) {
    ch[name] = { x: c.x0 ?? REST[name], v: c.v0 ?? 0, k: c.k, c: c.c, to: c.to ?? REST[name] };
  }
  const [px, py] = pivot;
  const val = (n) => (ch[n] ? ch[n].x : REST[n]);

  return new Promise((resolve) => {
    let last = performance.now();
    const tick = (now) => {
      if (g.__kRun !== run) return resolve();
      const dt = Math.min((now - last) / 1000, 1 / 30);
      last = now;
      let moving = false;
      const steps = 4;
      for (let i = 0; i < steps; i++) {
        for (const s of Object.values(ch)) {
          const a = -s.k * (s.x - s.to) - s.c * s.v;
          s.v += a * (dt / steps);
          s.x += s.v * (dt / steps);
        }
      }
      // dash: once off the right edge, jump to the left edge and fly home.
      if (preset === "dash" && ch.x.to > 0 && ch.x.x > 26) {
        ch.x.x = -30;
        ch.x.to = 0;
      }
      for (const s of Object.values(ch)) {
        if (Math.abs(s.x - s.to) > 0.002 || Math.abs(s.v) > 0.02) moving = true;
      }
      const t =
        `translate(${val("x")} ${val("y")}) translate(${px} ${py}) ` +
        `rotate(${val("rot")}) scale(${val("sx")} ${val("sy")}) translate(${-px} ${-py})`;
      g.setAttribute("transform", t);
      onFrame?.({ x: val("x"), y: val("y"), rot: val("rot") });

      if (moving) {
        requestAnimationFrame(tick);
      } else {
        g.removeAttribute("transform"); // spin ends at 360, same as 0
        resolve();
      }
    };
    requestAnimationFrame(tick);
  });
}
