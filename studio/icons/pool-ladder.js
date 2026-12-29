import { gloss } from "./kit.js";
const C = { base: "#2C9CDB", shade: "#1C74AA", light: "#D3ECFA", water: "#6FD0FF", waterShade: "#3FB4EE" };
// Front view from the pool: two hooked rails curl back over the edge, three steps between, water below.
// Rail tube: up from the water, over a round hook, down to the deck (4.4 wide).
const RAIL_L = "M18.2 37 V14 A6.7 6.7 0 0 0 4.8 14 V19 A2.2 2.2 0 0 0 9.2 19 V14 A2.3 2.3 0 0 1 13.8 14 V37 A2.2 2.2 0 0 0 18.2 37 Z";
const RAIL_R = "M29.8 37 V14 A6.7 6.7 0 0 1 43.2 14 V19 A2.2 2.2 0 0 1 38.8 19 V14 A2.3 2.3 0 0 0 34.2 14 V37 A2.2 2.2 0 0 1 29.8 37 Z";
const step = (n, y) => `<rect data-part="${n}" x="15" y="${y}" width="18" height="4" rx="1.6"/>`;
const STEPS = [["step1", 15.5], ["step2", 22.5], ["step3", 29.5]];
const WATER = "M4 35 Q8 33 12 35 T20 35 T28 35 T36 35 T44 35 V42 A2 2 0 0 1 42 44 H6 A2 2 0 0 1 4 42 Z";
const disc = (cx, cy, r) => `M${cx - r} ${cy} A${r} ${r} 0 1 0 ${cx + r} ${cy} A${r} ${r} 0 1 0 ${cx - r} ${cy} Z`;
// Splash drops jump up on both sides as the last step dips into the water.
const DROPS = [[7.5, 30, 1.8], [11.5, 27, 1.6], [40.5, 30, 1.8], [36.5, 27, 1.6]];
export default {
  name: "pool-ladder", label: "Pool ladder", group: "Spa & wellness", story: "Steps dip one by one, then splash", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${STEPS.map(([n, y]) => step(n, y).replace("<rect ", `<rect fill="${C.shade}" `)).join("")}
  <path d="${RAIL_L}" fill="${C.base}"/><path d="${RAIL_R}" fill="${C.base}"/>
  ${gloss(14.8, 16, 1.8)}${gloss(30.8, 16, 1.8)}
  <path d="${WATER}" fill="${C.water}" opacity=".85"/>
  <path class="dt" d="M8 39.5 Q11 38 14 39.5 M30 40 Q33 38.5 36 40" fill="none" stroke="#fff" stroke-width="1.2" stroke-linecap="round" opacity=".7"/>
  <g data-part="splash" opacity="0"><g data-part="drops">${DROPS.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${C.waterShade}"/>`).join("")}</g></g>
</svg>`,
  glyph: `
  ${STEPS.map(([n, y]) => step(n, y)).join("")}
  <path class="gap" d="${RAIL_L}"/><path d="${RAIL_L}"/><path class="gap" d="${RAIL_R}"/><path d="${RAIL_R}"/>
  <path class="gap" d="${WATER}"/><path d="${WATER}"/>
  <path class="ko dt" d="M8 39.5 H14 V40.8 H8 Z"/>
  <g data-part="splash" opacity="0"><g data-part="drops">${DROPS.map(([x, y, r]) => `<path d="${disc(x, y, r)}"/>`).join("")}</g></g>`,
  line: `
  ${STEPS.map(([n, y]) => step(n, y).replace("<rect ", '<rect class="s" ')).join("")}
  <path class="s" d="${RAIL_L}"/><path class="s" d="${RAIL_R}"/>
  <path d="M4 35.5 Q8 33.5 12 35.5 T20 35.5 T28 35.5 T36 35.5 T44 35.5"/>
  <path class="dt" d="M8 40.5 Q12 38.5 16 40.5 T24 40.5 T32 40.5 T40 40.5"/>
  <g data-part="splash" opacity="0"><g data-part="drops">${DROPS.map(([x, y, r]) => `<circle class="s lt" cx="${x}" cy="${y}" r="${r}"/>`).join("")}</g></g>`,
  parts: { step1: null, step2: null, step3: null, splash: null, drops: "splash" },
  motion: [
    { verb: "press", part: "step1", depth: 2 },
    { verb: "press", part: "step2", depth: 2, delay: 220 },
    { verb: "press", part: "step3", depth: 2, delay: 440 },
    { verb: "light", glow: "splash", rays: "drops", hold: 350, tone: "none", delay: 560 },
  ],
};
