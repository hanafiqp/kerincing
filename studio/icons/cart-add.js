import { solid, gloss } from "./kit.js";
const C = { base: "#22C55E", shade: "#15994A", light: "#D7F8E3", tyre: "#2F3D4F", badge: "#FF9F1C", badgeShade: "#D97A00", box: "#FFE6B3" };
// Add to cart: a trolley with a parcel in its basket and a round plus badge above the front.
const BASKET = "M10.5 17 H38 A1.6 1.6 0 0 1 39.5 19 L36.4 31.6 A2.4 2.4 0 0 1 34.1 33.5 H15.3 A2.4 2.4 0 0 1 13 31.6 L9 19 A1.6 1.6 0 0 1 10.5 17 Z";
const HANDLE = "M4.5 10.4 H8.4 L12 17.4 L9.4 19 L6.8 13.6 H4.5 A1.6 1.6 0 0 1 4.5 10.4 Z";
const FRAME = "M14.4 33 H17.2 L18.2 35.6 H36.5 A1.4 1.4 0 0 1 36.5 38.4 H16.4 Z";
const BOX = "M17.5 11 H26.5 A1.5 1.5 0 0 1 28 12.5 V22 H16 V12.5 A1.5 1.5 0 0 1 17.5 11 Z";
const BADGE = "M37 3 A7 7 0 1 1 37 17 A7 7 0 1 1 37 3 Z";
const PLUS = "M36 6.5 H38 V9 H40.5 V11 H38 V13.5 H36 V11 H33.5 V9 H36 Z";
const wheel = (cx, kind) => {
  if (kind === "svg") return `<circle cx="${cx}" cy="41.5" r="3" fill="${C.tyre}"/><circle class="dt" cx="${cx}" cy="41.5" r="1.1" fill="${C.light}"/>`;
  if (kind === "glyph") return `<circle cx="${cx}" cy="41.5" r="3.2"/>`;
  return `<circle class="s lt" cx="${cx}" cy="41.5" r="3"/>`;
};
export default {
  name: "cart-add", label: "Add to cart", group: "Shopping", story: "Parcel drops in, plus badge pops", color: C.base, accent: C.badge,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${wheel(18.5, "svg")}${wheel(33.5, "svg")}
  <path d="${FRAME}" fill="${C.shade}"/><path d="${HANDLE}" fill="${C.shade}"/>
  <g data-part="item"><path d="${BOX}" fill="${C.box}"/><rect class="dt" x="20.8" y="11" width="2.4" height="11" fill="${C.badge}" opacity=".6"/></g>
  ${solid(BASKET, C, 1.4)}
  <rect class="dt" x="11.5" y="24.4" width="26" height="1.6" rx=".8" fill="${C.light}" opacity=".75"/>
  ${gloss(12.5, 19, 10)}
  <g data-part="badge">${solid(BADGE, { base: C.badge, shade: C.badgeShade }, 1.2)}<path d="${PLUS}" fill="#fff"/></g>
</svg>`,
  glyph: `
  ${wheel(18.5, "glyph")}${wheel(33.5, "glyph")}
  <path d="${FRAME}"/><path d="${HANDLE}"/>
  <g data-part="item"><path class="gap" d="${BOX}"/><path d="${BOX}"/></g>
  <path class="gap" d="${BASKET}"/><path d="${BASKET}"/>
  <path class="ko dt" d="M18 21 h3 v8 h-3 Z M28 21 h3 v8 h-3 Z"/>
  <g data-part="badge"><path class="gap" d="${BADGE}"/><path d="${BADGE}"/><path class="ko" d="${PLUS}"/></g>`,
  line: `
  ${wheel(18.5, "line")}${wheel(33.5, "line")}
  <path d="M15.8 33.5 L17.4 37 H36"/><path d="M4.5 12 H7.6 L10.4 17.2"/>
  <g data-part="item"><path class="s lt" d="${BOX}"/></g>
  <path class="s" d="${BASKET}"/>
  <g data-part="badge"><path class="s ac" d="${BADGE}"/><path d="M37 7 V13 M34 10 H40"/></g>`,
  parts: { item: null, badge: null },
  motion: [
    { verb: "slide", sfx: "none", part: "item", by: [0, -7], hold: 160, material: "none" },
    { verb: "pop", part: "badge", scale: 1.35, delay: 520 },
  ],
  pen: { 5: [35, 6.2] },
};
