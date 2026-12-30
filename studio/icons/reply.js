import { solid, gloss } from "./kit.js";
const C = { base: "#14B8A6", shade: "#0E9384", light: "#D5F7F2" };
// Reply arrow: a fat head pointing left, its shaft running right and bending down.
const ARROW = "M6.2 17.5 L15 8.6 Q17.5 6.3 17.5 9.8 V15 H25 A17 17 0 0 1 42 32 V40 A4 4 0 0 1 34 40 V32 A9 9 0 0 0 25 23 H17.5 V28.2 Q17.5 31.7 15 29.4 L6.2 20.5 Q4.7 19 6.2 17.5 Z";
export default {
  name: "reply", label: "Reply", group: "Communication", story: "Arrow swoops back to the sender", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="arrow">${solid(ARROW, C, 1.8)}
    <path class="hl" d="M20 17.5 H25 A13 13 0 0 1 33 20.5" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width="2" stroke-linecap="round"/></g>
</svg>`,
  glyph: `
  <g data-part="arrow"><path d="${ARROW}"/></g>`,
  line: `
  <g data-part="arrow"><path class="s" d="${ARROW}"/></g>`,
  parts: { arrow: null },
  motion: [{ verb: "slide", part: "arrow", by: [-5, -1], hold: 200, material: "whoosh" }],
  pen: { 0: "M6.95 18.96 L24.32 19.01 Q25.68 19.02 27.02 19.23 Q28.36 19.44 29.61 19.98 L30.23 20.25 Q31.89 20.98 33.27 22.14 Q34.66 23.3 35.67 24.8 L35.74 24.89 Q36.68 26.3 37.22 27.91 Q37.76 29.52 37.8 31.22 L38.07 42.7 M16.03 8.36 L6.95 18.96 L15.97 29.62" },
};
