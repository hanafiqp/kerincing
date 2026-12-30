import { solid, gloss } from "./kit.js";
const C = { base: "#F5B82E", shade: "#C98B0E", light: "#FFE7A8", bag: "#E5484D", bagShade: "#B42A32", bag2: "#2BB3C0", bag2Shade: "#1A8792", tyre: "#3A3F4B" };
// Bellhop cart: brass arch rail on a deck, two bags riding on it.
const RAIL_L = "M9.5 33 V14 A5 5 0 0 1 14.5 9 H33.5 A5 5 0 0 1 38.5 14 V33";
const RAIL_G = "M8 33 V14 A6.5 6.5 0 0 1 14.5 7.5 H33.5 A6.5 6.5 0 0 1 40 14 V33 H37 V14 A3.5 3.5 0 0 0 33.5 10.5 H14.5 A3.5 3.5 0 0 0 11 14 V33 Z";
const DECK = "M7.5 32 H40.5 A2.5 2.5 0 0 1 43 34.5 A2.5 2.5 0 0 1 40.5 37 H7.5 A2.5 2.5 0 0 1 5 34.5 A2.5 2.5 0 0 1 7.5 32 Z";
const BIG = "M16 16 H22 A3 3 0 0 1 25 19 V32 H13 V19 A3 3 0 0 1 16 16 Z";
const SMALL = "M30.5 22 H33 A2.5 2.5 0 0 1 35.5 24.5 V32 H28 V24.5 A2.5 2.5 0 0 1 30.5 22 Z";
const HANDLE_L = "M16.5 16 V14.5 A1.5 1.5 0 0 1 18 13 H20 A1.5 1.5 0 0 1 21.5 14.5 V16";
// Line layer (fun): bigger bags stand in front of the rail posts and a thick deck hides the wheel tops,
// so color outweighs the rail and wheel ink.
const BIG_L = "M10.5 15 H22.5 A3 3 0 0 1 25.5 18 V32 H7.5 V18 A3 3 0 0 1 10.5 15 Z";
const SMALL_L = "M25.5 19.5 H38 A2.5 2.5 0 0 1 40.5 22 V32 H25.5 Z"; // leans on the big bag: one shared edge
const HANDLE_LL = "M30.5 19.5 V18 A1.5 1.5 0 0 1 32 16.5 H34 A1.5 1.5 0 0 1 35.5 18 V19.5";
const DECK_L = "M8.5 31 H39.5 A3.5 3.5 0 0 1 39.5 38 H8.5 A3.5 3.5 0 0 1 8.5 31 Z";
const wheel = (part, cx, kind) => {
  if (kind === "svg") return `<g data-part="${part}"><circle cx="${cx}" cy="41" r="4" fill="${C.tyre}"/><circle class="dt" cx="${cx}" cy="41" r="1.6" fill="${C.light}"/><rect class="dt" x="${cx - 0.8}" y="37.6" width="1.6" height="2.4" rx=".8" fill="${C.light}"/></g>`;
  if (kind === "glyph") return `<g data-part="${part}"><circle class="gap" cx="${cx}" cy="41" r="4"/><circle cx="${cx}" cy="41" r="4"/><circle class="ko" cx="${cx}" cy="39.4" r="1.3"/></g>`;
  return `<g data-part="${part}"><circle class="s" cx="${cx}" cy="41" r="4"/><circle class="dot" cx="${cx}" cy="42.4" r="1"/></g>`;
};
export default {
  name: "luggage-cart", label: "Luggage cart", group: "Housekeeping", story: "Wheels roll, bags jiggle along", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <path d="${RAIL_L}" fill="none" stroke="${C.base}" stroke-width="3" stroke-linecap="round"/>
  <path class="hl" d="M9.5 20 V14 A5 5 0 0 1 14.5 9 H20" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="1" stroke-linecap="round"/>
  <g data-part="bags">
    <path d="${HANDLE_L}" fill="none" stroke="${C.bagShade}" stroke-width="2" stroke-linecap="round"/>
    ${solid(BIG, { base: C.bag, shade: C.bagShade }, 0)}
    <rect class="dt" x="13" y="22" width="12" height="1.6" fill="${C.bagShade}"/><rect class="dt" x="13" y="26.5" width="12" height="1.6" fill="${C.bagShade}"/>
    ${solid(SMALL, { base: C.bag2, shade: C.bag2Shade }, 0)}
    <rect class="dt" x="28" y="26" width="7.5" height="1.6" fill="${C.bag2Shade}"/></g>
  ${wheel("wheelB", 12, "svg")}${wheel("wheelF", 36, "svg")}
  ${solid(DECK, C, 1.2)}
  ${gloss(9, 33, 10)}
</svg>`,
  glyph: `
  <path d="${RAIL_G}"/>
  <g data-part="bags"><rect x="16.5" y="13" width="5" height="4" rx="1.5"/><path d="${BIG}"/><path class="gap" d="${SMALL}"/><path d="${SMALL}"/>
    <rect class="ko dt" x="13" y="22" width="12" height="1.6"/></g>
  ${wheel("wheelB", 12, "glyph")}${wheel("wheelF", 36, "glyph")}
  <path class="gap" d="${DECK}"/><path d="${DECK}"/>`,
  line: `
  <path d="${RAIL_L}"/>
  <g data-part="bags"><path d="${HANDLE_LL}"/><path class="s" d="${BIG_L}"/><path class="s" d="${SMALL_L}"/></g>
  ${wheel("wheelB", 12, "line")}${wheel("wheelF", 36, "line")}
  <path class="s" d="${DECK_L}"/>`,
  parts: { bags: null, wheelB: null, wheelF: null },
  motion: [
    { verb: "spin", sfx: "skate", part: "wheelB", pivot: [12, 41], turns: 2, duration: 1000, sound: "whoosh" },
    { verb: "spin", part: "wheelF", pivot: [36, 41], turns: 2, duration: 1000, sound: "none" },
    { verb: "ring", part: "bags", pivot: [24, 32], style: "rattle", amp: 3, tone: "none", delay: 80 },
  ],
  pen: { 2: [5.6, 5.6], 8: "M41.7 34.5 L6.3 34.5" },
};
