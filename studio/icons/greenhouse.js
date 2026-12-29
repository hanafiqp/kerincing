import { solid } from "./kit.js";
const C = { base: "#58A6E8", shade: "#3B84C6", light: "#DDF0FF", plant: "#5CC35A", plantShade: "#3E9E40" };
const f = (v) => +v.toFixed(2);
// A glass house: pitched frame, two big wall panes, and a roof vent pane on the right slope
// that is hinged at its top edge (near the ridge) and props open outward.
const HOUSE = "M24 6.5 L43 19.5 V41 A2 2 0 0 1 41 43 H7 A2 2 0 0 1 5 41 V19.5 Z";
const PANE_L = "M10.5 24.5 H19.5 A1.5 1.5 0 0 1 21 26 V40 H9 V26 A1.5 1.5 0 0 1 10.5 24.5 Z";
const PANE_R = "M28.5 24.5 H37.5 A1.5 1.5 0 0 1 39 26 V40 H27 V26 A1.5 1.5 0 0 1 28.5 24.5 Z";
// Vent: along the right slope from t=6 to t=17, set 2 to 6 units inside the roof line.
const R0 = [24, 6.5], u = [19 / Math.hypot(19, 13), 13 / Math.hypot(19, 13)], n = [-u[1], u[0]];
const at = (t, o) => `${f(R0[0] + t * u[0] + o * n[0])} ${f(R0[1] + t * u[1] + o * n[1])}`;
const VENT = `M${at(6, 2)} L${at(17, 2)} L${at(17, 6)} L${at(6, 6)} Z`;
const HINGE = at(6, 4).split(" ").map(Number);
// Two-leaf sprouts standing on the bottom of each pane (inside the glass).
const sprout = (x) => `M${x} 40 C${x - 5} 36.5 ${x - 5} 31.5 ${x - 3.5} 29 C${x - 1} 30 ${x} 34 ${x} 36.5 C${x} 34 ${x + 1} 30 ${x + 3.5} 29 C${x + 5} 31.5 ${x + 5} 36.5 ${x} 40 Z`;
const PLANT_L = sprout(15), PLANT_R = sprout(33);
export default {
  name: "greenhouse", label: "Greenhouse", group: "Garden", story: "Roof vent props open, sprouts perk up", color: C.base, accent: C.plant,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(HOUSE, C, 1.4)}
  <path d="${PANE_L}" fill="${C.light}"/><path d="${PANE_R}" fill="${C.light}"/>
  <path class="hl" d="M11 33 L17 26.5" stroke="#fff" stroke-width="1.6" stroke-linecap="round" opacity=".7"/>
  <path class="dt" d="M5 22 H43" stroke="${C.shade}" stroke-width="1.4"/>
  <g data-part="plantL"><path d="${PLANT_L}" fill="${C.plant}"/><path class="dt" d="M15 39 V33" stroke="${C.plantShade}" stroke-width="1.2" stroke-linecap="round"/></g>
  <g data-part="plantR"><path d="${PLANT_R}" fill="${C.plant}"/><path class="dt" d="M33 39 V33" stroke="${C.plantShade}" stroke-width="1.2" stroke-linecap="round"/></g>
  <g data-part="vent"><path d="${VENT}" fill="${C.light}" stroke="${C.shade}" stroke-width="1.2" stroke-linejoin="round"/></g>
</svg>`,
  glyph: `
  <path d="${HOUSE}"/><path class="ko" d="${PANE_L}"/><path class="ko" d="${PANE_R}"/>
  <g data-part="plantL"><path d="${PLANT_L}"/></g><g data-part="plantR"><path d="${PLANT_R}"/></g>
  <g data-part="vent"><path class="gap" d="${VENT}"/><path class="t2" d="${VENT}"/></g>`,
  line: `
  <path class="s" d="${HOUSE}"/><path class="s lt" d="${PANE_L}"/><path class="s lt" d="${PANE_R}"/>
  <g data-part="plantL"><path class="s ac" d="${PLANT_L}"/></g><g data-part="plantR"><path class="s ac" d="${PLANT_R}"/></g>
  <g data-part="vent"><path class="s lt" d="${VENT}"/></g>`,
  parts: { plantL: null, plantR: null, vent: null },
  motion: [
    { verb: "open", part: "vent", hinge: HINGE, angle: -38, hold: 700, material: "hard" },
    { verb: "pop", sfx: "rustle", part: "plantL", scale: 1.3, origin: "50% 100%", delay: 260 },
    { verb: "pop", part: "plantR", scale: 1.3, origin: "50% 100%", tone: "none", delay: 380 },
  ],
};
