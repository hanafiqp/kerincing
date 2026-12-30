import { solid, gloss } from "./kit.js";
const C = { base: "#E546A8", shade: "#B82A82", light: "#FFD6EE", ribbon: "#FFC94D", ribbonShade: "#D99A1A", sleeve: "#7C5CFF", sleeveShade: "#5A3BD6" };
// The card sits in a paper sleeve and slides up out of it, bow first.
const CARD = "M12 13 H36 A3 3 0 0 1 39 16 V35 H9 V16 A3 3 0 0 1 12 13 Z";
const SLEEVE = "M9 26 H39 A3 3 0 0 1 42 29 V40 A3 3 0 0 1 39 43 H9 A3 3 0 0 1 6 40 V29 A3 3 0 0 1 9 26 Z";
// Two loops and a knot, sitting on the card's top edge.
const BOW = "M24 13 C21 8 15.5 8.6 16.5 12 C17.2 14.4 21 14.6 24 13 Z M24 13 C27 8 32.5 8.6 31.5 12 C30.8 14.4 27 14.6 24 13 Z";
export default {
  name: "gift-card", label: "Gift card", group: "Payments", story: "Gift card slides out of its sleeve", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="card"><path d="${CARD}" fill="${C.base}"/>
    <rect x="21.5" y="13" width="5" height="22" fill="${C.ribbon}"/>
    <rect class="dt" x="9" y="20" width="30" height="2.4" fill="${C.ribbon}" opacity=".8"/>
    <path d="${BOW}" fill="${C.ribbon}"/><circle cx="24" cy="13" r="2" fill="${C.ribbonShade}"/>
    ${gloss(12, 15.5, 6)}</g>
  ${solid(SLEEVE, { base: C.sleeve, shade: C.sleeveShade }, 1.5)}
  <rect class="dt" x="10" y="36.5" width="10" height="2" rx="1" fill="${C.light}" opacity=".7"/>
</svg>`,
  glyph: `
  <g data-part="card"><path d="${CARD}"/><rect class="ko" x="22.4" y="16" width="3.2" height="19"/>
    <path d="${BOW}"/><circle class="ko dt" cx="24" cy="13" r="1"/></g>
  <path class="gap" d="${SLEEVE}"/><path d="${SLEEVE}"/>`,
  line: `
  <g data-part="card"><path class="s" d="${CARD}"/><path d="M24 16 V27"/>
    <path class="s lt" d="${BOW}"/></g>
  <path class="s lt" d="${SLEEVE}"/><path class="dt" d="M10.5 38 H18"/>`,
  parts: { card: null },
  motion: [{ verb: "slide", part: "card", by: [0, -6], hold: 600, material: "drawer" }],
  pen: { 0: [26, 7.1], 3: [36.8, 7] },
};
