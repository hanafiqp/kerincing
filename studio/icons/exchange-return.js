import { solid, gloss } from "./kit.js";
const C = { base: "#0EA5E9", shade: "#0779B0", light: "#D6F1FD", box: "#E3A469", boxShade: "#B9783F", tape: "#F6E2B0" };
// Returns: a parcel under a U-turn arrow. The parcel goes out to the right and comes back, the arrow nods.
const ARROW = "M37.5 20 A13.5 13.5 0 0 0 10.5 20 H6 L13 27.4 L20 20 H15.5 A8.5 8.5 0 0 1 32.5 20 Z";
const BOX = "M22 25 H35 A2 2 0 0 1 37 27 V40 A2 2 0 0 1 35 42 H22 A2 2 0 0 1 20 40 V27 A2 2 0 0 1 22 25 Z";
export default {
  name: "exchange-return", label: "Return & exchange", group: "Shopping", story: "Parcel goes out and comes back", color: C.base, accent: C.box,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="box">${solid(BOX, { base: C.box, shade: C.boxShade }, 1.4)}
    <rect x="26.5" y="25" width="4" height="7" fill="${C.tape}"/>
    <rect class="dt" x="22.5" y="36.5" width="6" height="2" rx="1" fill="${C.boxShade}"/></g>
  <g data-part="arrow">${solid(ARROW, C, 1.2)}
    <path class="hl" d="M16 13 A10 10 0 0 1 22 9.6" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="1.6" stroke-linecap="round"/></g>
</svg>`,
  glyph: `
  <g data-part="box"><path d="${BOX}"/><rect class="ko" x="26.5" y="25" width="4" height="7"/></g>
  <g data-part="arrow"><path class="gap" d="${ARROW}"/><path d="${ARROW}"/></g>`,
  line: `
  <g data-part="box"><path class="s ac" d="${BOX}"/><path d="M28.5 25.5 V31"/></g>
  <g data-part="arrow"><path class="s" d="${ARROW}"/></g>`,
  parts: { box: null, arrow: null },
  motion: [
    { verb: "slide", sfx: "swoosh", part: "box", by: [5, 0], hold: 220, material: "none" },
    { verb: "ring", part: "arrow", pivot: [24, 20], style: "swing", amp: 10, cycles: 1, tone: "none", delay: 420 },
  ],
  pen: { 0: [17.6, 5.6], 2: [5.6, 7.2] },
};
