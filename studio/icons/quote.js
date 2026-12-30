import { solid } from "./kit.js";
const C = { base: "#FF6F61", shade: "#D94C3F" };
// Two opening quote marks: a round blob with a tail that curls up to the right.
const mark = (x) => `M${x} 29.5 C${x} 18.5 ${x + 4.6} 11.2 ${x + 12.6} 8.2 A3 3 0 0 1 ${x + 15} 13.7 C${x + 12} 15.4 ${x + 10.2} 17.6 ${x + 9.6} 20.6 A9 9 0 1 1 ${x} 29.5 Z`;
const M1 = mark(4), M2 = mark(26);
export default {
  name: "quote", label: "Quote", group: "Text format", story: "Two quote marks hop, one then two", color: C.base,
  body: "rubber", size: 0.7,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="mark1">${solid(M1, C)}<circle class="hl" cx="9" cy="26.5" r="1.6" fill="#fff" opacity=".4"/></g>
  <g data-part="mark2">${solid(M2, C)}<circle class="hl" cx="31" cy="26.5" r="1.6" fill="#fff" opacity=".4"/></g>
</svg>`,
  glyph: `
  <g data-part="mark1"><path d="${M1}"/></g><g data-part="mark2"><path d="${M2}"/></g>`,
  line: `
  <g data-part="mark1"><path class="s" d="${M1}"/></g><g data-part="mark2"><path class="s" d="${M2}"/></g>`,
  parts: { mark1: null, mark2: null },
  motion: [
    { verb: "slide", sfx: "pair", part: "mark1", by: [0, -6], hold: 0, material: "none" },
    { verb: "slide", sfx: "none", part: "mark2", by: [0, -6], hold: 0, material: "none", delay: 180 },
  ],
  pen: { 0: [36.8, 6.3], 1: [36.8, 6.3] },
};
