import { solid, gloss } from "./kit.js";
const C = { base: "#14B8A6", shade: "#0E8C7E", light: "#D5F7F2", top: "#9BE7DC", bag: "#FF7A59", bagShade: "#D9573A", bag2: "#FFC23D", bag2Shade: "#D99A1A" };
// Baggage carousel: slatted top deck over a low skirt; two bags ride round on it.
const DECK = "M9 28 H39 L43.6 33.4 A1.5 1.5 0 0 1 42.5 36 H5.5 A1.5 1.5 0 0 1 4.4 33.4 Z";
const SKIRT = "M5 36 H43 V40 A3 3 0 0 1 40 43 H8 A3 3 0 0 1 5 40 Z";
const BIG = "M12.5 13 H22.5 A3 3 0 0 1 25.5 16 V31 H9.5 V16 A3 3 0 0 1 12.5 13 Z";
const HANDLE = "M14.5 13 V10.5 A1.5 1.5 0 0 1 16 9 H19 A1.5 1.5 0 0 1 20.5 10.5 V13";
const SMALL = "M30 19 H35 A3 3 0 0 1 38 22 V31 H27 V22 A3 3 0 0 1 30 19 Z";
export default {
  name: "baggage-claim", label: "Baggage claim", group: "Airport", story: "Bags ride round the carousel", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(SKIRT, C, 0)}
  <path d="${DECK}" fill="${C.top}"/>
  ${[12, 18, 24, 30, 36].map((x) => `<rect class="dt" x="${x - 0.6}" y="29" width="1.2" height="6" fill="${C.base}" opacity=".5"/>`).join("")}
  <g data-part="bags">
    <path d="${HANDLE}" fill="none" stroke="${C.bagShade}" stroke-width="2.2" stroke-linecap="round"/>
    ${solid(BIG, { base: C.bag, shade: C.bagShade }, 0)}
    <rect class="dt" x="13" y="17" width="1.6" height="11" rx=".8" fill="${C.bagShade}"/><rect class="dt" x="20.4" y="17" width="1.6" height="11" rx=".8" fill="${C.bagShade}"/>
    ${solid(SMALL, { base: C.bag2, shade: C.bag2Shade }, 0)}
    <rect x="29.5" y="23" width="6" height="4" rx="1" fill="${C.light}"/></g>
</svg>`,
  glyph: `
  <path d="${SKIRT}"/>
  <path class="gap" d="${DECK}"/><path d="${DECK}"/>
  <g data-part="bags">
    <path d="M13.6 13 V10.5 A2.4 2.4 0 0 1 16 8.1 H19 A2.4 2.4 0 0 1 21.4 10.5 V13 H19.6 V10.5 A.6 .6 0 0 0 19 9.9 H16 A.6 .6 0 0 0 15.4 10.5 V13 Z"/>
    <path class="gap" d="${BIG}"/><path d="${BIG}"/>
    <path class="gap" d="${SMALL}"/><path d="${SMALL}"/><rect class="ko" x="29.5" y="23" width="6" height="4" rx="1"/></g>`,
  line: `
  <path class="s" d="${SKIRT}"/><path class="s lt" d="${DECK}"/>
  <g data-part="bags">
    <path d="${HANDLE}"/>
    <path class="s" d="${BIG}"/>
    <path class="s" d="${SMALL}"/><path d="M30 25 H35"/></g>`,
  parts: { bags: null },
  motion: [{ verb: "slide", part: "bags", by: [5, 0], hold: 300, material: "drawer" }],
  pen: { 0: "M6.3 39.5 L41.7 39.5", 1: [42.2, 6.4], 3: [33.8, 5.6] },
};
