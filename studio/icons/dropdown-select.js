import { solid } from "./kit.js";
const C = { base: "#8B5CF6", shade: "#6a46bb" };
const A = { base: "#FFC933", shade: "#cca129" };
const P = { base: "#FFF6DF", shade: "#E3D3AA" };
const FIELD = "M9 5 H39 A4 4 0 0 1 43 9 V13.5 A4 4 0 0 1 39 17.5 H9 A4 4 0 0 1 5 13.5 V9 A4 4 0 0 1 9 5 Z";
const MENU = "M9 21.5 H39 A4 4 0 0 1 43 25.5 V39 A4 4 0 0 1 39 43 H9 A4 4 0 0 1 5 39 V25.5 A4 4 0 0 1 9 21.5 Z";
const MENU_RING = "M9 21.5 H39 A4 4 0 0 1 43 25.5 V39 A4 4 0 0 1 39 43 H9 A4 4 0 0 1 5 39 V25.5 A4 4 0 0 1 9 21.5 Z M10 24.5 H38 A2 2 0 0 1 40 26.5 V38 A2 2 0 0 1 38 40 H10 A2 2 0 0 1 8 38 V26.5 A2 2 0 0 1 10 24.5 Z";
const PICK = "M13 26.5 H35 A2.5 2.5 0 0 1 37.5 29 V30 A2.5 2.5 0 0 1 35 32.5 H13 A2.5 2.5 0 0 1 10.5 30 V29 A2.5 2.5 0 0 1 13 26.5 Z";
const ITEM = "M12 37.3 L25 37.3";
const ITEM_F = "M12 35.9 L25 35.9 A1.4 1.4 0 0 1 25 38.7 L12 38.7 A1.4 1.4 0 0 1 12 35.9 Z";
const LABEL = "M11.5 11.2 L21 11.2";
const LABEL_F = "M11.5 9.7 L21 9.7 A1.5 1.5 0 0 1 21 12.7 L11.5 12.7 A1.5 1.5 0 0 1 11.5 9.7 Z";
const CHEV = "M30 9.3 L34 13.2 L38 9.3";
const CHEV_F = "M31.19 8.08 L35.19 11.98 A1.7 1.7 0 0 1 32.81 14.42 L28.81 10.52 A1.7 1.7 0 0 1 31.19 8.08 Z M32.81 11.98 L36.81 8.08 A1.7 1.7 0 0 1 39.19 10.52 L35.19 14.42 A1.7 1.7 0 0 1 32.81 11.98 Z";
export default {
  name: "dropdown-select", label: "Dropdown", group: "Form controls", story: "Menu folds up and drops open again", color: C.base, accent: "#FFC933",
  body: "ui", size: 0.9, glass: { front: ["field"], back: ["menu"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="menu">${solid(MENU, P, 1.4)}<path d="${PICK}" fill="${A.base}"/><path d="${ITEM}" fill="none" stroke="${C.shade}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></g>
  <g data-part="field">${solid(FIELD, C, 1.4)}<path d="${LABEL}" fill="none" stroke="${P.base}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><path d="${CHEV}" fill="none" stroke="${P.base}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></g>
</svg>`,
  glyph: `
  <g data-part="menu"><path fill-rule="evenodd" d="${MENU_RING}"/><path class="t2" d="${PICK}"/><path d="${ITEM_F}"/></g>
  <g data-part="field"><path d="${FIELD}"/><path class="ko" d="${LABEL_F}"/><path class="ko" d="${CHEV_F}"/></g>`,
  line: `
  <g data-part="menu"><path class="s lt" d="${MENU}"/><path class="s ac" d="${PICK}"/><path d="${ITEM}"/></g>
  <g data-part="field"><path class="s" d="${FIELD}"/><path d="${LABEL}"/><path d="${CHEV}"/></g>`,
  parts: { menu: null, field: null },
  motion: [
    { verb: "press", part: "field", depth: 1, sfx: "stepdown" },
    { verb: "open", part: "menu", hinge: [24, 17], mode: "fold", axis: "y", fold: 0, hold: 200, delay: 40, sfx: "none" },
  ],
  pen: { 0: [38, 7.4], 1: "M36.2 29.5 L11.8 29.5", 3: [21.2, 6.7] },
};
