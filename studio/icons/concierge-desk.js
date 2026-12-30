import { solid, gloss } from "./kit.js";
const C = { base: "#E58B4E", shade: "#B9622C", light: "#FBD9BC", bell: "#FFC23D", bellShade: "#D9951A" };
// Front view of the desk: a wide top slab over the cabinet with a brass name plaque, a service bell on the slab.
const SLAB = "M6 22 H42 A2.5 2.5 0 0 1 44.5 24.5 V25 A2.5 2.5 0 0 1 42 27.5 H6 A2.5 2.5 0 0 1 3.5 25 V24.5 A2.5 2.5 0 0 1 6 22 Z";
const BODY = "M7 27 H41 V41 A3 3 0 0 1 38 44 H10 A3 3 0 0 1 7 41 Z";
const DOME = "M23 19 A8 8 0 0 1 39 19 Z";
const PLATE = "M22.5 18.5 H39.5 A1.75 1.75 0 0 1 39.5 22 H22.5 A1.75 1.75 0 0 1 22.5 18.5 Z";
const PLUNGER = { x: 28.5, y: 6.5, width: 5, height: 7, rx: 2 };
const attrs = (o) => Object.entries(o).map(([k, v]) => `${k}="${v}"`).join(" ");
export default {
  name: "concierge-desk", label: "Concierge desk", group: "Concierge", story: "Bell on the desk is tapped, dings", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(BODY, C, 1.5)}
  <rect x="15" y="31.5" width="18" height="6" rx="3" fill="${C.bell}"/>
  <rect class="dt" x="18.5" y="34" width="11" height="1.2" rx=".6" fill="${C.bellShade}"/>
  ${solid(SLAB, C, 1.5)}${gloss(7, 23.3, 12)}
  <g data-part="bell">
    <g data-part="plunger"><rect ${attrs(PLUNGER)} fill="${C.bellShade}"/></g>
    <path d="${DOME}" fill="${C.bell}"/>
    <path class="hl" d="M26.5 16.5 A4.5 4.5 0 0 1 28.8 13.6" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="1.8" stroke-linecap="round"/>
    <path d="${PLATE}" fill="${C.bellShade}"/></g>
</svg>`,
  glyph: `
  <path d="${BODY}"/><rect class="ko" x="15" y="31.5" width="18" height="6" rx="3"/>
  <path class="gap" d="${SLAB}"/><path d="${SLAB}"/>
  <g data-part="bell">
    <g data-part="plunger"><rect ${attrs(PLUNGER)}/></g>
    <path class="gap" d="${DOME}"/><path d="${DOME}"/>
    <path class="gap" d="${PLATE}"/><path d="${PLATE}"/></g>`,
  line: `
  <path class="s" d="${BODY}"/><rect class="s lt" x="15" y="31.5" width="18" height="6" rx="3"/>
  <path class="s" d="${SLAB}"/>
  <g data-part="bell">
    <g data-part="plunger"><rect class="s" ${attrs(PLUNGER)}/></g>
    <path class="s lt" d="${DOME}"/>
    <path class="s" d="${PLATE}"/></g>`,
  parts: { bell: null, plunger: "bell" },
  motion: [{ verb: "press", part: "plunger", depth: 2.5, squash: "bell", ding: 1568 }],
  pen: { 0: [38.6, 7], 1: "M31.7 34.5 L16.3 34.5", 2: "M43.2 24.75 L4.8 24.75", 5: "M39.94 20.25 L22.06 20.25" },
};
