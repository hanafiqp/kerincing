import { solid, gloss } from "./kit.js";
const C = { base: "#F25555", shade: "#C73535", light: "#FFE0E0", cable: "#4A5060", glass: "#D6ECFF" };
// A gondola cabin hanging from a grip on a sloping cable. The cable stays; the cabin glides along it and sways.
const CABIN = "M15 18 H33 A4 4 0 0 1 37 22 V36 A4 4 0 0 1 33 40 H15 A4 4 0 0 1 11 36 V22 A4 4 0 0 1 15 18 Z";
const GLASS = "M16 21.5 H32 A1.5 1.5 0 0 1 33.5 23 V28.5 A1.5 1.5 0 0 1 32 30 H16 A1.5 1.5 0 0 1 14.5 28.5 V23 A1.5 1.5 0 0 1 16 21.5 Z";
// Cable from (3, 11.8) to (45, 4.2): slope -0.18, the grip rides it at x 24, y 8.
const CABLE_G = "M3 11 L45 3.4 L45.3 5 L3.3 12.6 Z";
export default {
  name: "cable-car", label: "Cable car", group: "Vehicles", story: "Cabin glides up the cable and sways", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <path d="M3 11.8 L45 4.2" stroke="${C.cable}" stroke-width="1.8" stroke-linecap="round"/>
  <g data-part="carrier">
    <g data-part="cabin">
      <rect x="23" y="8" width="2" height="11" fill="${C.cable}"/>
      <rect x="20" y="5.5" width="8" height="4" rx="2" fill="${C.cable}"/>
      ${solid(CABIN, C, 1.4)}
      <path d="${GLASS}" fill="${C.glass}"/>
      <rect class="dt" x="23.2" y="21.5" width="1.6" height="8.5" fill="${C.base}"/>
      <rect class="dt" x="11" y="34" width="26" height="1.6" fill="${C.shade}"/>
      ${gloss(14, 19.4, 6)}</g></g>
</svg>`,
  glyph: `
  <path d="${CABLE_G}"/>
  <g data-part="carrier">
    <g data-part="cabin">
      <rect x="22.8" y="9" width="2.4" height="10"/>
      <rect class="gap" x="20" y="5.5" width="8" height="4" rx="2"/><rect x="20" y="5.5" width="8" height="4" rx="2"/>
      <path d="${CABIN}"/><path class="ko" d="${GLASS}"/>
      <rect class="dt" x="23.2" y="21.5" width="1.6" height="8.5"/></g></g>`,
  line: `
  <path d="M3 11.8 L45 4.2"/>
  <g data-part="carrier">
    <g data-part="cabin">
      <path d="M24 10 V18"/>
      <rect class="s" x="20" y="5.5" width="8" height="4.5" rx="2.25"/>
      <path class="s" d="${CABIN}"/><path class="s lt" d="${GLASS}"/></g></g>`,
  parts: { carrier: null, cabin: "carrier" },
  motion: [
    { verb: "slide", sfx: "train", part: "carrier", by: [6, -1.1], hold: 700, material: "none" },
    { verb: "ring", part: "cabin", pivot: [24, 8], style: "swing", amp: 6, cycles: 2, tone: "none", delay: 250 },
  ],
  pen: { 3: [26, 6.5] },
};
