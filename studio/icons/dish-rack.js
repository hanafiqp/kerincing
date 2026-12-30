import { solid, gloss } from "./kit.js";
const C = { base: "#86C83E", shade: "#5E9A22", light: "#E4F5CF", plate: "#FFFDF6", plateShade: "#E3E8DA" };
// Drying rack: a drip tray holding two plates on edge. The back plate wobbles and clinks against the front one.
const TRAY = "M4 33 H44 V38 A4 4 0 0 1 40 42 H8 A4 4 0 0 1 4 38 Z";
const disc = (cx, cy, r) => `M${cx - r} ${cy} A${r} ${r} 0 1 0 ${cx + r} ${cy} A${r} ${r} 0 1 0 ${cx - r} ${cy} Z`;
const BIG = disc(17, 22, 12);
const SMALL = disc(32, 25, 9);
export default {
  name: "dish-rack", label: "Dish rack", group: "Kitchen", story: "Plate wobbles and clinks in the rack", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <path class="dt" d="M8 34 V20 M40 34 V22" fill="none" stroke="${C.shade}" stroke-width="2" stroke-linecap="round"/>
  <g data-part="plate">${solid(BIG, { base: C.plate, shade: C.plateShade }, 1)}
    <circle cx="17" cy="22" r="7.5" fill="none" stroke="${C.plateShade}" stroke-width="1.8"/></g>
  ${solid(SMALL, { base: C.plate, shade: C.plateShade }, 1)}
  <circle class="dt" cx="32" cy="25" r="5.5" fill="none" stroke="${C.plateShade}" stroke-width="1.6"/>
  ${solid(TRAY, C, 1.6)}
  <path class="dt" d="M10 33 V30 M17 33 V30 M24 33 V30 M31 33 V30 M38 33 V30" fill="none" stroke="${C.shade}" stroke-width="1.8" stroke-linecap="round"/>
  ${gloss(8, 35.5, 10)}
</svg>`,
  glyph: `
  <g data-part="plate"><path d="${BIG}"/><circle class="ko" cx="17" cy="22" r="7.5"/><circle cx="17" cy="22" r="5.7"/></g>
  <path class="gap" d="${SMALL}"/><path d="${SMALL}"/>
  <path class="gap" d="${TRAY}"/><path d="${TRAY}"/>`,
  line: `
  <g data-part="plate"><path class="s lt" d="${BIG}"/><circle cx="17" cy="22" r="7"/></g>
  <path class="s lt" d="${SMALL}"/>
  <path class="s" d="${TRAY}"/>`,
  parts: { plate: null },
  // Pivot at the plate's foot in the tray; a high ceramic clink on each knock.
  motion: [{ verb: "ring", part: "plate", pivot: [17, 34], style: "swing", amp: 9, cycles: 2, tone: "bell", pitch: 2350 }],
  pen: { 0: [49.4, 5.8], 3: [41.6, 6.7] },
};
