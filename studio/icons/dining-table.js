import { solid, gloss } from "./kit.js";
const C = { base: "#4FB96B", shade: "#338F4D", light: "#FFF3DC", wood: "#F0A855", woodShade: "#C27D34" };
// A dining table from the side: thick top on one stout leg, a cream bowl on it, and a wooden chair at each end.
// Both chairs scrape back from the table, wait, and are pushed in again.
const TOP = "M13.5 17 H34.5 A3.25 3.25 0 0 1 34.5 23.5 H13.5 A3.25 3.25 0 0 1 13.5 17 Z";
const LEG = "M21 22 H27 V41.5 A1.5 1.5 0 0 1 25.5 43 H22.5 A1.5 1.5 0 0 1 21 41.5 Z";
const BOWL = "M17 8.5 H31 A1.2 1.2 0 0 1 32.2 9.8 A8.2 7.6 0 0 1 24 17 A8.2 7.6 0 0 1 15.8 9.8 A1.2 1.2 0 0 1 17 8.5 Z";
const CHAIR_L = "M6 8.5 A2.5 2.5 0 0 1 8.5 11 V27 H14 A2.5 2.5 0 0 1 16.5 29.5 V41.8 A1.2 1.2 0 0 1 15.3 43 H12.7 A1.2 1.2 0 0 1 11.5 41.8 V33.5 H8.5 V41.8 A1.2 1.2 0 0 1 7.3 43 H4.7 A1.2 1.2 0 0 1 3.5 41.8 V11 A2.5 2.5 0 0 1 6 8.5 Z";
const CHAIR_R = "M42 8.5 A2.5 2.5 0 0 0 39.5 11 V27 H34 A2.5 2.5 0 0 0 31.5 29.5 V41.8 A1.2 1.2 0 0 0 32.7 43 H35.3 A1.2 1.2 0 0 0 36.5 41.8 V33.5 H39.5 V41.8 A1.2 1.2 0 0 0 40.7 43 H43.3 A1.2 1.2 0 0 0 44.5 41.8 V11 A2.5 2.5 0 0 0 42 8.5 Z";
export default {
  name: "dining-table", label: "Dining table", group: "Home & furniture", story: "Chairs scrape back, then tuck in", color: C.base, accent: C.wood,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <path d="${LEG}" fill="${C.shade}"/>
  <g data-part="chairL"><path d="${CHAIR_L}" fill="${C.wood}"/></g><g data-part="chairR"><path d="${CHAIR_R}" fill="${C.wood}"/></g>
  <path d="${BOWL}" fill="${C.light}"/>${solid(TOP, C, 1.2)}${gloss(14, 18.4, 10)}
</svg>`,
  glyph: `
  <path d="${LEG}"/>
  <g data-part="chairL"><path d="${CHAIR_L}"/></g><g data-part="chairR"><path d="${CHAIR_R}"/></g>
  <path class="t2" d="${BOWL}"/><path class="gap" d="${TOP}"/><path d="${TOP}"/>`,
  line: `
  <path class="s" d="${LEG}"/>
  <g data-part="chairL"><path class="s ac" d="${CHAIR_L}"/></g><g data-part="chairR"><path class="s ac" d="${CHAIR_R}"/></g>
  <path class="s lt" d="${BOWL}"/><path class="s" d="${TOP}"/>`,
  parts: { chairL: null, chairR: null },
  motion: [
    { verb: "slide", part: "chairL", by: [-2.2, 0], hold: 380, material: "drawer" },
    { verb: "slide", part: "chairR", by: [2.2, 0], hold: 380, material: "none", delay: 90 },
  ],
  pen: { 1: [31.4, 7.4], 2: [95.6, 7.4] },
};
