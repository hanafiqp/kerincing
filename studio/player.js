// Studio player: runs one icon's motion and sound together.
//
// Re-trigger rule: a new click cancels the running animations (the parts
// snap back to rest) and fades out the old sound, then starts fresh.
// Nothing queues, so 10 fast clicks never leave a delayed tail.

import { Voice, render } from "./audio.js";
import { spring } from "./easing.js";

// Guarded so icon files can also be imported outside a browser (site build, CLI, MCP server).
export const reducedMotion = globalThis.matchMedia?.("(prefers-reduced-motion: reduce)") ?? { matches: false, addEventListener() {} };

export { spring, ease } from "./easing.js";
import { runIcon } from "./verbs.js";

// The squash of the whole icon under a press: down in 70 ms, then it springs back.
const up = spring({ stiffness: 520, damping: 15 });
export const PRESS = { easing: up.easing, duration: 70 + up.duration };

const running = new WeakMap(); // svg -> Voice
const voices = new Set(); // every voice that may still be sounding

// Fade out every sound now (used by the mute toggle).
export function stopAllSounds() {
  for (const v of voices) v.stop();
  voices.clear();
}

// How many plays may still be sounding.
export const sounding = () => voices.size;

// pan: moves the whole sound, -1 left .. 1 right. Leave it at 0 and the motion alone says where things are heard.
export function trigger(svg, icon, { pan = 0, sound = true, volume = 1, reduced = reducedMotion.matches } = {}) {
  // Stop what this icon was doing.
  const prev = running.get(svg);
  if (prev) {
    prev.stop();
    voices.delete(prev);
  }
  for (const a of svg.getAnimations({ subtree: true })) a.cancel();

  const voice = sound ? new Voice(pan, undefined, undefined, volume) : null;
  const anims = [];
  const waiting = []; // animations that start after a step delay
  const ctx = {
    part: (name) => svg.querySelector(`[data-part="${name}"]`),
    // Animate a part. delay/duration in ms.
    // Fill: never held after the end (every motion ends at rest; test: "every animation
    // ends at its part's rest"). The first frame is held through the delay, except a
    // step's own `delay` (stepDelay) on a part another step also moves: holding there
    // would freeze the part while the other step moves it (decided after all steps run).
    anim(name, keyframes, opts = {}) {
      const el = typeof name === "string" ? ctx.part(name) : name;
      if (!el || reduced) return;
      const { stepDelay = 0, ...o } = opts;
      const a = el.animate(keyframes, { fill: (o.delay ?? 0) > 0 ? "backwards" : "none", ...o });
      if (stepDelay > 0 && !("fill" in o)) waiting.push({ a, el, own: (o.delay ?? 0) - stepDelay });
      anims.push(a);
    },
    sound: voice ?? silent,
  };
  // Joyful press: the whole icon squashes down and springs back, on top of its own story.
  const body = svg.querySelector(":scope > g.k-v");
  if (body) {
    body.style.transformBox = "fill-box";
    body.style.transformOrigin = "50% 100%";
    ctx.anim(body, [
      { transform: "none", easing: "cubic-bezier(.3,0,.6,1)" },
      { transform: "scale(1.08, .9)", offset: 70 / PRESS.duration, easing: PRESS.easing },
      { transform: "none" },
    ], { duration: PRESS.duration });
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
  runIcon(ctx, icon);
  for (const w of waiting) {
    const shared = anims.some((a) => a !== w.a && a.effect.target === w.el);
    if (shared && w.own <= 0) w.a.effect.updateTiming({ fill: "none" });
  }

  // When all are done, drop the fills so parts are back at their markup state.
  Promise.all(anims.map((a) => a.finished))
    .then(() => anims.forEach((a) => a.cancel()))
    .catch(() => {}); // cancelled by a re-trigger
}

// An icon's sound as an AudioBuffer, without playing it. options: see render() in audio.js.
export const renderSound = (icon, options) =>
  render((sound) => {
    const ctx = { part: () => null, anim() {}, sound };
    runIcon(ctx, icon);
  }, options);

const silent = new Proxy({}, { get: () => () => {} });
