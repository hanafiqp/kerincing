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
  pen: { 0: "M33.75 5.3 L33.73 17.9 Q33.73 19.6 33.33 21.26 L33.26 21.55 Q32.93 22.92 32.18 24.11 Q31.44 25.3 30.39 26.23 Q29.33 27.16 28.06 27.75 Q26.78 28.34 25.39 28.55 Q24 28.75 22.61 28.55 Q21.22 28.34 19.94 27.75 Q18.67 27.16 17.61 26.23 Q16.56 25.3 15.82 24.11 Q15.07 22.92 14.74 21.55 L14.67 21.26 Q14.27 19.6 14.27 17.9 L14.25 5.3", 1: "M40.7 40.5 L7.3 40.5" },
};
