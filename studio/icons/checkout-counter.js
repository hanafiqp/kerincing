import { solid, gloss } from "./kit.js";
const C = { base: "#6366F1", shade: "#4346C9", light: "#E3E4FF", belt: "#3B3F8F", item: "#FF9F1C", itemShade: "#D97A00", screen: "#DFF7EA", tick: "#22C55E" };
// Supermarket checkout seen from the side: a counter with a conveyor belt, and a till screen on a post at the end.
const COUNTER = "M7 29 H41 A3 3 0 0 1 44 32 V40 A3 3 0 0 1 41 43 H7 A3 3 0 0 1 4 40 V32 A3 3 0 0 1 7 29 Z";
const BELT = "M6 24 H31 A2.5 2.5 0 0 1 31 29 H6 A2.5 2.5 0 0 1 6 24 Z";
const SCREEN = "M33 6 H42 A2 2 0 0 1 44 8 V16 A2 2 0 0 1 42 18 H33 A2 2 0 0 1 31 16 V8 A2 2 0 0 1 33 6 Z";
const ITEM = "M8.5 14 H16.5 A1.5 1.5 0 0 1 18 15.5 V24 H7 V15.5 A1.5 1.5 0 0 1 8.5 14 Z";
const TICK = "M34.2 12.2 L36 10.4 L37.4 11.8 L40.6 8.6 L42.4 10.4 L37.4 15.4 Z";
export default {
  name: "checkout-counter", label: "Checkout counter", group: "Shopping", story: "Item rides the belt, till beeps", color: C.base, accent: C.item,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <rect x="36.5" y="17" width="2.6" height="12" fill="${C.shade}"/>
  ${solid(SCREEN, C, 1.2)}
  <rect x="33.5" y="8.5" width="8" height="7" rx="1.2" fill="${C.screen}"/>
  <path data-part="glow" d="${TICK}" fill="${C.tick}" opacity="0"/>
  ${solid(COUNTER, C, 1.6)}
  <rect class="dt" x="8" y="34" width="14" height="2" rx="1" fill="${C.light}" opacity=".5"/>
  <path d="${BELT}" fill="${C.belt}"/>
  <path class="dt" d="M10 25.6 h1.6 v1.8 h-1.6 Z M16 25.6 h1.6 v1.8 h-1.6 Z M22 25.6 h1.6 v1.8 h-1.6 Z M28 25.6 h1.6 v1.8 h-1.6 Z" fill="${C.light}" opacity=".6"/>
  ${gloss(8, 31, 12)}
  <g data-part="item">${solid(ITEM, { base: C.item, shade: C.itemShade }, 1)}
    <rect class="dt" x="7" y="17.5" width="11" height="2" fill="${C.itemShade}"/></g>
</svg>`,
  glyph: `
  <rect x="36.5" y="17" width="2.6" height="12"/>
  <path d="${SCREEN}"/><rect class="ko" x="33.5" y="8.5" width="8" height="7" rx="1.2"/>
  <path data-part="glow" d="${TICK}" opacity="0"/>
  <path class="gap" d="${COUNTER}"/><path d="${COUNTER}"/>
  <path class="ko" d="${BELT}"/>
  <g data-part="item"><path class="gap" d="${ITEM}"/><path d="${ITEM}"/></g>`,
  line: `
  <path d="M37.8 18.5 V28.5"/>
  <path class="s" d="${SCREEN}"/><rect class="s lt" x="33.5" y="8.5" width="8" height="7" rx="1.5"/>
  <rect data-part="glow" class="lit" x="33.5" y="8.5" width="8" height="7" rx="1.5" opacity="0"/>
  <path class="s" d="${COUNTER}"/>
  <path class="s lt" d="${BELT}"/>
  <g data-part="item"><path class="s ac" d="${ITEM}"/></g>`,
  parts: { glow: null, item: null },
  motion: [
    { verb: "slide", part: "item", by: [13, 0], hold: 420, material: "none", sfx: "none" },
    { verb: "light", sfx: "beep", glow: "glow", hold: 260, delay: 300, tone: "none" },
  ],
  pen: { 4: [38, 7.1], 5: "M32.2 26.5 L4.8 26.5" },
};
