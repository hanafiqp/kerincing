import { solid } from "./kit.js";
const C = { base: "#58A6E8", shade: "#3B84C6", light: "#DDF0FF", plant: "#5CC35A", plantShade: "#3E9E40" };
const f = (v) => +v.toFixed(2);
// A glass house: pitched frame, one wide glass front, and a roof vent pane on the right slope
// that is hinged at its top edge (near the ridge) and props open outward.
const HOUSE = "M24 6.5 L43 19.5 V41 A2 2 0 0 1 41 43 H7 A2 2 0 0 1 5 41 V19.5 Z";
const PANE = "M10.5 23 H37.5 A1.5 1.5 0 0 1 39 24.5 V39 A1.5 1.5 0 0 1 37.5 40.5 H10.5 A1.5 1.5 0 0 1 9 39 V24.5 A1.5 1.5 0 0 1 10.5 23 Z";
// Vent: along the right slope from t=4.5 to t=15.5, set 2 to 7 units inside the roof line.
const R0 = [24, 6.5], u = [19 / Math.hypot(19, 13), 13 / Math.hypot(19, 13)], n = [-u[1], u[0]];
const at = (t, o) => `${f(R0[0] + t * u[0] + o * n[0])} ${f(R0[1] + t * u[1] + o * n[1])}`;
const VENT = `M${at(4.5, 2)} L${at(15.5, 2)} L${at(15.5, 7)} L${at(4.5, 7)} Z`;
const HINGE = at(4.5, 4.5).split(" ").map(Number);
// Two big two-leaf sprouts standing at the bottom of the glass front.
const sprout = (x) => `M${x} 40.5 C${x - 6} 38.5 ${x - 6.5} 32.5 ${x - 5} 28 C${x - 1.5} 29 ${x} 31 ${x} 33 C${x} 31 ${x + 1.5} 29 ${x + 5} 28 C${x + 6.5} 32.5 ${x + 6} 38.5 ${x} 40.5 Z`;
const PLANT_L = sprout(16.2), PLANT_R = sprout(31.8);
export default {
  name: "greenhouse", label: "Greenhouse", group: "Garden", story: "Roof vent props open, sprouts perk up", color: C.base, accent: C.plant,
  face: { x: 19.5, y: 18, s: 0.7 },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(HOUSE, C, 1.4)}
  <path d="${PANE}" fill="${C.light}"/><path class="dt" d="M24 23 V40.5" stroke="${C.base}" stroke-width="1.8"/>
  <path class="hl" d="M11.5 30 L16 25.5" stroke="#fff" stroke-width="1.6" stroke-linecap="round" opacity=".7"/>
  <path class="dt" d="M5 20.5 H43" stroke="${C.shade}" stroke-width="1.4"/>
  <g data-part="plantL"><path d="${PLANT_L}" fill="${C.plant}"/><path class="dt" d="M16.2 39.5 V35" stroke="${C.plantShade}" stroke-width="1.2" stroke-linecap="round"/></g>
  <g data-part="plantR"><path d="${PLANT_R}" fill="${C.plant}"/><path class="dt" d="M31.8 39.5 V35" stroke="${C.plantShade}" stroke-width="1.2" stroke-linecap="round"/></g>
  <g data-part="vent"><path d="${VENT}" fill="${C.light}" stroke="${C.shade}" stroke-width="1.2" stroke-linejoin="round"/></g>
</svg>`,
  glyph: `
  <path d="${HOUSE}"/><path class="ko" d="${PANE}"/>
  <g data-part="plantL"><path d="${PLANT_L}"/></g><g data-part="plantR"><path d="${PLANT_R}"/></g>
  <g data-part="vent"><path class="gap" d="${VENT}"/><path class="t2" d="${VENT}"/></g>`,
  line: `
  <path class="s" d="${HOUSE}"/><path class="s lt" d="${PANE}"/>
  <g data-part="plantL"><path class="s ac" d="${PLANT_L}"/></g><g data-part="plantR"><path class="s ac" d="${PLANT_R}"/></g>
  <g data-part="vent"><path class="s lt" d="${VENT}"/></g>`,
  parts: { plantL: null, plantR: null, vent: null },
  motion: [
    { verb: "open", part: "vent", hinge: HINGE, angle: -38, hold: 700, material: "hard" },
    { verb: "pop", sfx: "rustle", part: "plantL", scale: 1.18, origin: "50% 100%", delay: 260 },
    { verb: "pop", part: "plantR", scale: 1.18, origin: "50% 100%", tone: "none", delay: 380 },
  ],
  pen: { 0: [12.8, 7.4], 2: "M10.86 30.11 L16.2 35.79 L21.54 30.11", 3: "M26.46 30.11 L31.8 35.79 L37.14 30.11", 4: "M26.24 13.49 L33.18 18.23" },
};
