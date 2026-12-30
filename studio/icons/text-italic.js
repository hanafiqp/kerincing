import { solid } from "./kit.js";
const C = { base: "#E0457B", shade: "#B82A5C" };
// A fat I with two feet, leaning to the right.
const I = "M20.5 6 H36.5 A3.5 3.5 0 0 1 36.5 13 H33.4 L27 35 H27.5 A3.5 3.5 0 0 1 27.5 42 H11.5 A3.5 3.5 0 0 1 11.5 35 H14.6 L21 13 H20.5 A3.5 3.5 0 0 1 20.5 6 Z";
export default {
  name: "text-italic", label: "Italic", group: "Text format", story: "The I stands up straight, then leans", color: C.base,
  body: "rubber", size: 0.8,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="letter">${solid(I, C)}<rect class="hl" x="21" y="8" width="8" height="1.6" rx=".8" fill="#fff" opacity=".4"/></g>
</svg>`,
  glyph: `
  <g data-part="letter"><path d="${I}"/></g>`,
  line: `
  <g data-part="letter"><path class="s" d="${I}"/></g>`,
  parts: { letter: null },
  // No verb skews, so the letter turns on its foot: upright, then back to its slant.
  motion: [{ verb: "press", part: "letter", hinge: [19.5, 42], angle: -16, hold: 260, sfx: "swipe", sfxAt: 260 }],
  pen: { 0: [32, 7.4] },
};
