// Studio player: runs one icon's motion and sound together.
//
// Re-trigger rule: a new click cancels the running animations (the parts
// snap back to rest) and fades out the old sound, then starts fresh.
// Nothing queues, so 10 fast clicks never leave a delayed tail.

import { Voice } from "./audio.js";
import { spring } from "./easing.js";

export const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

export { spring, ease } from "./easing.js";
import { runMotion } from "./verbs.js";

const running = new WeakMap(); // svg -> Voice
const voices = new Set(); // every voice that may still be sounding

// Fade out every sound now (used by the mute toggle).
export function stopAllSounds() {
  for (const v of voices) v.stop();
  voices.clear();
}

export function trigger(svg, icon, { pan = 0, sound = true, reduced = reducedMotion.matches } = {}) {
  // Stop what this icon was doing.
  const prev = running.get(svg);
  if (prev) {
    prev.stop();
    voices.delete(prev);
  }
  for (const a of svg.getAnimations({ subtree: true })) a.cancel();

  const voice = sound ? new Voice(pan) : null;
  const anims = [];
  const ctx = {
    part: (name) => svg.querySelector(`[data-part="${name}"]`),
    // Animate a part. delay/duration in ms.
    // Fill: the first frame is held only through the verb's own delay (a stagger inside
    // one step), never through a step's `delay` (stepDelay) and never after the end.
    // Every motion ends at rest (test: "every animation ends at its part's rest"), and
    // holding would freeze a part that another step on the same part is still moving.
    anim(name, keyframes, opts = {}) {
      const el = typeof name === "string" ? ctx.part(name) : name;
      if (!el || reduced) return;
      const { stepDelay = 0, ...o } = opts;
      anims.push(el.animate(keyframes, { fill: (o.delay ?? 0) - stepDelay > 0 ? "backwards" : "none", ...o }));
    },
    sound: voice ?? silent,
  };
  // Joyful press: the whole icon squashes down and springs back, on top of its own story.
  const body = svg.querySelector(":scope > g.k-v");
  if (body) {
    body.style.transformBox = "fill-box";
    body.style.transformOrigin = "50% 100%";
    const pop = spring({ stiffness: 520, damping: 14 });
    ctx.anim(body, [
      { transform: "none", easing: "cubic-bezier(.3,0,.6,1)" },
      { transform: "scale(1.08, .9)", offset: 70 / (70 + pop.duration), easing: pop.easing },
      { transform: "none" },
    ], { duration: 70 + pop.duration });
  }
  if (voice) {
    running.set(svg, voice);
    voices.add(voice);
    voice.onDone = () => {
      voices.delete(voice);
      if (running.get(svg) === voice) running.delete(svg);
    };
  } else {
    running.delete(svg);
  }
  // Verb icons describe motion as data; hero icons have their own play().
  if (icon.motion) runMotion(ctx, icon.motion);
  else icon.play(ctx);

  // When all are done, drop the fills so parts are back at their markup state.
  Promise.all(anims.map((a) => a.finished))
    .then(() => anims.forEach((a) => a.cancel()))
    .catch(() => {}); // cancelled by a re-trigger
}

const silent = new Proxy({}, { get: () => () => {} });
