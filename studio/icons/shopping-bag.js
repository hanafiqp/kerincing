import { solid, gloss } from "./kit.js";
const C = { base: "#FF8A3D", shade: "#D9661C", light: "#FFE3CC", box: "#7C5CFA", boxShade: "#5A3DD6" };
// Boutique paper bag with a ribbon handle; a gift box sits inside, its top just showing.
const BAG = "M11.5 18 H36.5 A2 2 0 0 1 38.5 19.9 L40 41 A3 3 0 0 1 37 44 H11 A3 3 0 0 1 8 41 L9.5 19.9 A2 2 0 0 1 11.5 18 Z";
const HANDLE = "M16.5 19 V14 A7.5 7.5 0 0 1 31.5 14 V19";
const HANDLE_G = "M15.3 19 V14 A8.7 8.7 0 0 1 32.7 14 V19 H30.3 V14 A6.3 6.3 0 0 0 17.7 14 V19 Z";
const BOX = "M19.5 13 H28.5 A1.5 1.5 0 0 1 30 14.5 V24 H18 V14.5 A1.5 1.5 0 0 1 19.5 13 Z";
export default {
  name: "shopping-bag", label: "Shopping bag", group: "Shopping", story: "Bag swings, a gift box peeks up", color: C.base, accent: C.box,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="bag">
    <path d="${HANDLE}" fill="none" stroke="${C.shade}" stroke-width="2.4" stroke-linecap="round"/>
    <g data-part="item"><path d="${BOX}" fill="${C.box}"/><rect class="dt" x="22.6" y="13" width="2.8" height="11" fill="${C.light}" opacity=".8"/></g>
    ${solid(BAG, C, 1.6)}
    <rect class="dt" x="9.4" y="18" width="29.2" height="2.6" fill="${C.shade}" opacity=".5"/>
    <circle cx="24" cy="31.5" r="4.5" fill="${C.light}"/>
    ${gloss(12, 24, 9)}</g>
</svg>`,
  glyph: `
  <g data-part="bag">
    <path d="${HANDLE_G}"/>
    <g data-part="item"><path class="gap" d="${BOX}"/><path d="${BOX}"/></g>
    <path class="gap" d="${BAG}"/><path d="${BAG}"/>
    <circle class="ko" cx="24" cy="31.5" r="4.5"/></g>`,
  line: `
  <g data-part="bag">
    <path d="${HANDLE}"/>
    <g data-part="item"><path class="s ac" d="${BOX}"/></g>
    <path class="s" d="${BAG}"/>
    <circle class="s lt" cx="24" cy="31.5" r="4.5"/></g>`,
  parts: { bag: null, item: "bag" },
  motion: [
    { verb: "ring", part: "bag", pivot: [24, 7], style: "swing", amp: 6, cycles: 2, tone: "none" },
    { verb: "slide", sfx: "rustle", part: "item", by: [0, -6], hold: 360, delay: 150, material: "none" },
  ],
  pen: { 2: [29.6, 7.4] },
};
