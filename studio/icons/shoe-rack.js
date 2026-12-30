import { solid, gloss } from "./kit.js";
const C = { base: "#8F6BF0", shade: "#6A48C9", light: "#FFF3DC", shoe: "#FF8A4C", shoeShade: "#D9642A", boot: "#FFB27A" };
// A low two-tier rack from the front. On top a boot and a sneaker, below it another sneaker.
// The sneaker hops off the shelf with a squeak and lands back in its place.
const RACK = "M5.5 19 H42.5 A1.5 1.5 0 0 1 44 20.5 V42.5 A1.5 1.5 0 0 1 42.5 44 H40 A1.5 1.5 0 0 1 38.5 42.5 V42 H9.5 V42.5 A1.5 1.5 0 0 1 8 44 H5.5 A1.5 1.5 0 0 1 4 42.5 V20.5 A1.5 1.5 0 0 1 5.5 19 Z";
const BAY = "M9 24.5 H39 V38 H9 Z";
const BOOT = "M7 3.5 H14 A1.5 1.5 0 0 1 15.5 5 V9.5 C15.5 11 16.6 11.6 17.8 11.9 C20.4 12.5 21.5 14.2 21.5 16.5 V19 H5.5 V5 A1.5 1.5 0 0 1 7 3.5 Z";
// Sneaker facing right: heel tab, ankle dip, tongue, toe. Heel at x, sole on y; 19 wide, 12 high.
const shoe = (x, y) => `M${x} ${y} V${y - 9} A1.5 1.5 0 0 1 ${x + 1.5} ${y - 10.5} C${x + 3.2} ${y - 10.5} ${x + 3.4} ${y - 9.6} ${x + 5} ${y - 9.6} C${x + 6.4} ${y - 9.6} ${x + 6.6} ${y - 11.5} ${x + 8.4} ${y - 11.5} C${x + 10.4} ${y - 11.5} ${x + 10.6} ${y - 7.8} ${x + 14.5} ${y - 7} C${x + 17.6} ${y - 6.3} ${x + 19} ${y - 4.4} ${x + 19} ${y - 1.5} V${y} Z`;
const SNEAKER = shoe(24, 19);
const LOW = shoe(14.5, 38);
const sole = (x, y) => `M${x} ${y - 3.4} H${x + 18.8} A6 6 0 0 1 ${x + 19} ${y - 1.5} V${y} H${x} Z`;
export default {
  name: "shoe-rack", label: "Shoe rack", group: "Home & furniture", story: "Sneaker hops up with a squeak", color: C.base, accent: C.shoe,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(RACK, C, 0)}<path d="${BAY}" fill="${C.shade}"/>${gloss(7, 21.6, 12)}
  <path d="${BOOT}" fill="${C.boot}"/>
  <path d="${LOW}" fill="${C.shoe}"/><path d="${sole(14.5, 38)}" fill="${C.light}"/>
  <g data-part="sneaker"><path d="${SNEAKER}" fill="${C.shoe}"/><path d="${sole(24, 19)}" fill="${C.light}"/>
    <path class="dt" d="M33.6 9.6 L32 11 M36.4 11.8 L35 13.2" stroke="${C.light}" stroke-width="1.6" stroke-linecap="round" fill="none"/></g>
</svg>`,
  glyph: `
  <path d="${RACK}"/><path class="ko" d="${BAY}"/>
  <path class="gap" d="${BOOT}"/><path d="${BOOT}"/>
  <path d="${LOW}"/><rect class="ko dt" x="14.5" y="34" width="19" height="1.4"/>
  <g data-part="sneaker"><path class="gap" d="${SNEAKER}"/><path d="${SNEAKER}"/><rect class="ko dt" x="24" y="15" width="19" height="1.6"/></g>`,
  line: `
  <path class="s" d="${RACK}"/><path class="s lt" d="${BAY}"/>
  <path class="s ac" d="${BOOT}"/>
  <path class="s ac" d="${LOW}"/><path class="dt" d="M15.5 34.4 H32.5"/>
  <g data-part="sneaker"><path class="s ac" d="${SNEAKER}"/><path d="M25 15.4 H42"/></g>`,
  parts: { sneaker: null },
  motion: [{ verb: "slide", part: "sneaker", by: [0, -5], hold: 60, material: "none", sfx: "squeak" }],
  pen: { 0: [44, 7.4] },
};
