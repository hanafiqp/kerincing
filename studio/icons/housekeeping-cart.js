import { solid, gloss } from "./kit.js";
const C = { base: "#15AABF", shade: "#0C7F90", light: "#D2F4F9", towel: "#FF8FB1", towelShade: "#E0628A", bag: "#7C5CFA", bagShade: "#5A3DD6", tyre: "#3A3F4B" };
// Maid's cart: shelf cabinet with fresh towels, a linen bag hanging on the left, push handle on the right.
const CAB = "M17 9 H37 A3 3 0 0 1 40 12 V37 H14 V12 A3 3 0 0 1 17 9 Z";
const TOP = "M18.5 12.5 H35.5 A1.5 1.5 0 0 1 37 14 V22 H17 V14 A1.5 1.5 0 0 1 18.5 12.5 Z";
const LOW = "M17 25 H37 V34 H17 Z";
const TOWEL1 = "M21.5 16 H32.5 A2 2 0 0 1 34.5 18 V22 H19.5 V18 A2 2 0 0 1 21.5 16 Z";
const TOWEL2 = "M21.5 28 H32.5 A2 2 0 0 1 34.5 30 V34 H19.5 V30 A2 2 0 0 1 21.5 28 Z";
const BAG = "M5 13 H16 V32 A4.5 4.5 0 0 1 11.5 36.5 H9.5 A4.5 4.5 0 0 1 5 32 Z";
const HANDLE_L = "M40 13 H43 V27 H40";
const wheel = (part, cx, kind) => {
  if (kind === "svg") return `<g data-part="${part}"><circle cx="${cx}" cy="41" r="4" fill="${C.tyre}"/><circle class="dt" cx="${cx}" cy="41" r="1.6" fill="${C.light}"/><rect class="dt" x="${cx - 0.8}" y="37.6" width="1.6" height="2.4" rx=".8" fill="${C.light}"/></g>`;
  if (kind === "glyph") return `<g data-part="${part}"><circle cx="${cx}" cy="41" r="4"/><circle class="ko" cx="${cx}" cy="39.4" r="1.3"/></g>`;
  return `<g data-part="${part}"><circle class="s" cx="${cx}" cy="41" r="4"/><circle class="dot" cx="${cx}" cy="39.7" r="1"/></g>`;
};
export default {
  name: "housekeeping-cart", label: "Housekeeping cart", group: "Housekeeping", story: "Cart rolls up, wheels turn", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="cart">
    ${wheel("wheelB", 18, "svg")}${wheel("wheelF", 36, "svg")}
    <path d="${HANDLE_L}" fill="none" stroke="${C.shade}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
    ${solid(CAB, C, 1.2)}
    <path d="${TOP}" fill="${C.light}"/><path d="${LOW}" fill="${C.light}"/>
    <path d="${TOWEL1}" fill="${C.towel}"/><rect class="dt" x="19.5" y="19" width="15" height="1.4" fill="${C.towelShade}"/>
    <path d="${TOWEL2}" fill="${C.towel}"/><rect class="dt" x="19.5" y="31" width="15" height="1.4" fill="${C.towelShade}"/>
    ${solid(BAG, { base: C.bag, shade: C.bagShade }, 1.2)}
    <rect class="dt" x="5" y="13" width="11" height="2.4" fill="${C.bagShade}"/>
    ${gloss(7, 18, 1.6).replace('height="1.6"', 'height="9"')}</g>
</svg>`,
  glyph: `
  <g data-part="cart">
    ${wheel("wheelB", 18, "glyph")}${wheel("wheelF", 36, "glyph")}
    <path d="M40 12 H44.2 V28 H40 V25.6 H41.8 V14.4 H40 Z"/>
    <path class="gap" d="${CAB}"/><path d="${CAB}"/><path class="ko" d="${TOP}"/><path class="ko" d="${LOW}"/>
    <path d="${TOWEL1}"/><path d="${TOWEL2}"/>
    <path class="gap" d="${BAG}"/><path d="${BAG}"/><rect class="ko dt" x="5" y="15.5" width="11" height="1.6"/></g>`,
  line: `
  <g data-part="cart">
    ${wheel("wheelB", 18, "line")}${wheel("wheelF", 36, "line")}
    <path d="${HANDLE_L}"/>
    <path class="s" d="${CAB}"/><path class="s lt" d="${TOP}"/><path class="s lt" d="${LOW}"/>
    <path class="s" d="${TOWEL1}"/><path class="s dt" d="${TOWEL2}"/>
    <path class="s" d="${BAG}"/><path class="dt" d="M5 16.5 H16"/></g>`,
  parts: { cart: null, wheelB: "cart", wheelF: "cart" },
  motion: [
    { verb: "slide", part: "cart", by: [3, 0], hold: 220, material: "drawer" },
    { verb: "spin", part: "wheelB", pivot: [18, 41], turns: 1, duration: 420, sound: "none" },
    { verb: "spin", part: "wheelF", pivot: [36, 41], turns: 1, duration: 420, sound: "none" },
  ],
};
