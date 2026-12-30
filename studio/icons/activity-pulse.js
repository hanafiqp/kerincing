import { solid } from "./kit.js";
const C = { base: "#FF7043", shade: "#D94F24" };
// One fat pulse line: flat, a tall spike, a deep dip, flat again (the outline of a 6.4 thick stroke).
const PULSE = "M7.2 22.8 L11.77 22.8 L17 8.59 A3.2 3.2 0 0 1 23.08 8.84 L28.56 28.42 L30.04 24.79 A3.2 3.2 0 0 1 33 22.8 L40.8 22.8 A3.2 3.2 0 0 1 40.8 29.2 L35.15 29.2 L30.96 39.51 A3.2 3.2 0 0 1 24.92 39.16 L19.58 20.09 L17 27.11 A3.2 3.2 0 0 1 14 29.2 L7.2 29.2 A3.2 3.2 0 0 1 7.2 22.8 Z";
const beat = (delay, sfx) => ({ verb: "open", part: "pulse", hinge: [24, 26], mode: "fold", fold: 0.38, hold: 0, delay, sfx, sfxAt: 300 });
export default {
  name: "activity-pulse", label: "Activity", group: "Charts", story: "The line goes flat, then beats twice", color: C.base,
  body: "ui", size: 0.7,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="pulse">${solid(PULSE, C, 1.8)}</g>
</svg>`,
  glyph: `
  <g data-part="pulse"><path d="${PULSE}"/></g>`,
  line: `
  <g data-part="pulse"><path class="s" d="${PULSE}"/></g>`,
  parts: { pulse: null },
  motion: [beat(0, "heartbeat"), beat(560, "none"), { verb: "press", part: "pulse", depth: 1, delay: 1180, sfx: "none" }],
  pen: { 0: "M6 26 H14 L20.2 9.6 L28 38.4 L33 26 H42" },
};
