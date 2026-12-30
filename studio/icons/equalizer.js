import { solid, gloss } from "./kit.js";
const C = { base: "#10B981", shade: "#0B8A61", light: "#D1FAE9" };
// Four fat level bars standing on one baseline; each bounces from its foot like a music level meter.
const FOOT = 42;
const W = 7.75;
const BARS = [["bar1", 4, 19], ["bar2", 14.75, 7], ["bar3", 25.5, 24], ["bar4", 36.25, 13]];
// Round top (a half circle), small rounded corners at the foot.
const D = Object.fromEntries(BARS.map(([n, x, top]) => [n, `M${x} ${top + W / 2} A${W / 2} ${W / 2} 0 0 1 ${x + W} ${top + W / 2} V${FOOT - 2} A2 2 0 0 1 ${x + W - 2} ${FOOT} H${x + 2} A2 2 0 0 1 ${x} ${FOOT - 2} Z`]));
// How far each bar stretches (scaleY from its foot) as the beat hits.
const FOLD = { bar1: 1.45, bar2: 0.55, bar3: 1.7, bar4: 0.6 };
const DELAY = { bar1: 0, bar2: 90, bar3: 170, bar4: 60 };
export default {
  name: "equalizer", label: "Equalizer", group: "Media controls", story: "Level bars bounce to the music", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${BARS.map(([n, x, top]) => `<g data-part="${n}">${solid(D[n], C, 1.4)}${gloss(x + 2, top + 2.4, 3.5)}</g>`).join("\n  ")}
</svg>`,
  glyph: `
  ${BARS.map(([n]) => `<path data-part="${n}" d="${D[n]}"/>`).join("\n  ")}`,
  line: `
  ${BARS.map(([n]) => `<path data-part="${n}" class="s" d="${D[n]}"/>`).join("\n  ")}`,
  parts: { bar1: null, bar2: null, bar3: null, bar4: null },
  motion: BARS.map(([n, x], i) => ({
    verb: "open", part: n, hinge: [x + W / 2, FOOT], mode: "fold", fold: FOLD[n], hold: 140,
    ...(DELAY[n] ? { delay: DELAY[n] } : {}), sfx: i === 0 ? "music" : "none",
  })),
  pen: { 0: "M7.88 20.3 L7.88 40.7", 1: "M18.63 8.3 L18.63 40.7", 2: "M29.38 25.3 L29.38 40.7", 3: "M40.13 14.3 L40.13 40.7" },
};
