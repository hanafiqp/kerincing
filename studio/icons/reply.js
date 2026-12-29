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
};
