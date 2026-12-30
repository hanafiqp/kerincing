import { solid } from "./kit.js";
const C = { base: "#E0457B", shade: "#B82A5C", bar: "#FFC83D", barShade: "#DB9E0F" };
// A fat U with a bar under it.
const U = "M11.5 4 H17 A2 2 0 0 1 19 6 V19 A5 5 0 0 0 29 19 V6 A2 2 0 0 1 31 4 H36.5 A2 2 0 0 1 38.5 6 V19 A14.5 14.5 0 0 1 9.5 19 V6 A2 2 0 0 1 11.5 4 Z";
const BAR = "M9 37.5 H39 A3 3 0 0 1 39 43.5 H9 A3 3 0 0 1 9 37.5 Z";
export default {
  name: "text-underline", label: "Underline", group: "Text format", story: "A line draws itself under the U", color: C.base, accent: C.bar,
  body: "ui", size: 0.8,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="letter">${solid(U, C)}<rect class="hl" x="12" y="6.5" width="1.8" height="10" rx=".9" fill="#fff" opacity=".4"/></g>
  <g data-part="bar">${solid(BAR, { base: C.bar, shade: C.barShade }, 1.4)}</g>
</svg>`,
  glyph: `
  <g data-part="letter"><path d="${U}"/></g>
  <g data-part="bar"><path d="${BAR}"/></g>`,
  line: `
  <g data-part="letter"><path class="s" d="${U}"/></g>
  <g data-part="bar"><path class="s ac" d="${BAR}"/></g>`,
  parts: { letter: null, bar: null },
  // The line runs back to its left end and is drawn again; the U sits down on it.
  motion: [
    { verb: "open", part: "bar", hinge: [6, 40.5], mode: "fold", axis: "x", fold: 0.18, hold: 120, sfx: "write", sfxAt: 340 },
    { verb: "press", part: "letter", depth: 1.8, delay: 440, sfx: "none" },
  ],
};
