import { solid, gloss } from "./kit.js";
const C = { base: "#2F80ED", shade: "#1C5FC0", light: "#D6E6FF", tyre: "#33405C" };
// Supermarket trolley seen from the side: push handle on the left, wire basket, low frame, two castors.
const BASKET = "M12 13 H42 A1.6 1.6 0 0 1 43.5 15 L40 29.6 A2.4 2.4 0 0 1 37.7 31.5 H17.3 A2.4 2.4 0 0 1 15 29.6 L10.5 15 A1.6 1.6 0 0 1 12 13 Z";
const HANDLE = "M4.5 6.4 H9 L13.4 13.4 L10.8 15 L7.4 9.6 H4.5 A1.6 1.6 0 0 1 4.5 6.4 Z";
const FRAME = "M16.4 31 H19.2 L20.4 33.8 H40.5 A1.4 1.4 0 0 1 40.5 36.6 H18.6 Z";
const wheel = (part, cx, kind) => {
  if (kind === "svg") return `<g data-part="${part}"><circle cx="${cx}" cy="40.4" r="3.4" fill="${C.tyre}"/><circle class="dt" cx="${cx}" cy="40.4" r="1.3" fill="${C.light}"/><rect class="dt" x="${cx - 0.7}" y="37.4" width="1.4" height="2" rx=".7" fill="${C.light}"/></g>`;
  if (kind === "glyph") return `<g data-part="${part}"><circle cx="${cx}" cy="40.4" r="3.6"/><circle class="ko dt" cx="${cx}" cy="39.2" r="1.1"/></g>`;
  return `<g data-part="${part}"><circle class="s lt" cx="${cx}" cy="40.4" r="3.4"/><circle class="dot" cx="${cx}" cy="39.3" r="1"/></g>`;
};
const bars = [19, 24.5, 30, 35.5].map((x) => `<rect class="dt" x="${x}" y="16" width="1.6" height="13" rx=".8" fill="${C.light}" opacity=".75"/>`).join("");
export default {
  name: "shopping-cart", label: "Shopping cart", group: "Shopping", story: "Cart rolls forward, wheels spin", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="cart">
    ${wheel("wheelB", 20, "svg")}${wheel("wheelF", 37, "svg")}
    <path d="${FRAME}" fill="${C.shade}"/>
    <path d="${HANDLE}" fill="${C.shade}"/>
    ${solid(BASKET, C, 1.4)}
    ${bars}<rect class="dt" x="13" y="21.4" width="28" height="1.6" rx=".8" fill="${C.light}" opacity=".75"/>
    ${gloss(14, 15, 12)}</g>
</svg>`,
  glyph: `
  <g data-part="cart">
    ${wheel("wheelB", 20, "glyph")}${wheel("wheelF", 37, "glyph")}
    <path d="${FRAME}"/><path d="${HANDLE}"/>
    <path class="gap" d="${BASKET}"/><path d="${BASKET}"/>
    <path class="ko" d="M18.5 17 h3 v9.5 h-3 Z M25 17 h3 v9.5 h-3 Z M31.5 17 h3 v9.5 h-3 Z"/></g>`,
  line: `
  <g data-part="cart">
    ${wheel("wheelB", 20, "line")}${wheel("wheelF", 37, "line")}
    <path d="M17.8 31.5 L19.6 35.2 H40"/>
    <path d="M4.5 8 H8.2 L11.4 13.2"/>
    <path class="s" d="${BASKET}"/><path d="M23 17 V27 M31.5 17 V27"/></g>`,
  parts: { cart: null, wheelB: "cart", wheelF: "cart" },
  motion: [
    { verb: "slide", sfx: "skate", part: "cart", by: [3, 0], hold: 260, material: "none" },
    { verb: "spin", part: "wheelB", pivot: [20, 40.4], turns: 1, duration: 420, sound: "none" },
    { verb: "spin", part: "wheelF", pivot: [37, 40.4], turns: 1, duration: 420, sound: "none" },
  ],
  pen: { 6: [34.4, 6.6] },
};
