import { solid, gloss } from "./kit.js";
const C = { base: "#F6A623", shade: "#CC8212", light: "#FFF0CC", steel: "#E4E9F0", steelShade: "#B5BFCC", butter: "#FFE680" };
// Slotted turner with a pancake on it. The pancake is tossed up and flips over (butter side down), then lands.
const HEAD = "M7 31 H27 A3 3 0 0 1 30 34 V35.5 A3 3 0 0 1 27 38.5 H7 A3 3 0 0 1 4 35.5 V34 A3 3 0 0 1 7 31 Z";
const HANDLE = "M26.45 32.03 L40.45 21.03 A2.5 2.5 0 0 1 43.55 24.97 L29.55 35.97 Z";
const CAKE = "M6 26 A10 3.6 0 0 1 26 26 V28.5 A10 3.6 0 0 1 6 28.5 Z";
const TOP = "M6 26 A10 3.6 0 1 0 26 26 A10 3.6 0 1 0 6 26 Z";
const BUTTER = "M13.5 23.4 H18.5 A1.2 1.2 0 0 1 19.7 24.6 V25.6 A1.2 1.2 0 0 1 18.5 26.8 H13.5 A1.2 1.2 0 0 1 12.3 25.6 V24.6 A1.2 1.2 0 0 1 13.5 23.4 Z";
export default {
  name: "spatula", label: "Spatula", group: "Kitchen", story: "Pancake tossed up, flips over", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(HANDLE, C, 1)}
  ${solid(HEAD, { base: C.steel, shade: C.steelShade }, 1.2)}
  <path class="dt" d="M10 34.8 H14 M16 34.8 H20 M22 34.8 H26" fill="none" stroke="${C.steelShade}" stroke-width="1.6" stroke-linecap="round"/>
  <g data-part="lift"><g data-part="pancake">
    ${solid(CAKE, C, 1)}
    <path d="${TOP}" fill="#FFC85A"/>
    <path d="${BUTTER}" fill="${C.butter}"/>
    ${gloss(8.5, 25.2, 3)}</g></g>
</svg>`,
  glyph: `
  <path d="${HANDLE}"/><path class="gap" d="${HEAD}"/><path d="${HEAD}"/>
  <rect class="ko dt" x="10" y="34" width="4" height="1.8" rx=".9"/><rect class="ko dt" x="17" y="34" width="4" height="1.8" rx=".9"/>
  <g data-part="lift"><g data-part="pancake">
    <path class="gap" d="${CAKE}"/><path d="${CAKE}"/><path class="ko" d="${BUTTER}"/></g></g>`,
  line: `
  <path class="s" d="${HANDLE}"/><path class="s lt" d="${HEAD}"/>
  <g data-part="lift"><g data-part="pancake">
    <path class="s" d="${CAKE}"/><path class="s lt" d="${BUTTER}"/></g></g>`,
  parts: { lift: null, pancake: "lift" },
  motion: [
    { verb: "slide", part: "lift", by: [0, -11], hold: 300, material: "none", sfx: "sizzle" },
    { verb: "open", part: "pancake", hinge: [16, 27.5], mode: "fold", fold: -1, hold: 240, material: "soft", delay: 40 },
  ],
  pen: { 0: "M29.02 33.2 L42.95 22.26", 1: "M28.7 34.75 L5.3 34.75", 3: "M13.6 25.1 L18.4 25.1" },
};
