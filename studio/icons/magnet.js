import { solid, gloss } from "./kit.js";
const C = { base: "#F0433A", shade: "#C42A22", light: "#FFDCD9" };
const STEEL = { base: "#B4C3D8", shade: "#8798B0" };
// Horseshoe magnet, poles down, with a nail lying below. The nail jumps up and sticks to the poles.
const MAG = "M8 30 V20 A16 16 0 0 1 40 20 V30 H31 V20 A7 7 0 0 0 17 20 V30 Z";
const POLE_L = "M8 25 H17 V30 H8 Z";
const POLE_R = "M31 25 H40 V30 H31 Z";
const NAIL = "M4 33 H7.5 V35.5 H36 L43 38 L36 40.5 H7.5 V43 H4 Z";
export default {
  name: "magnet", label: "Magnet", group: "Tools", story: "Magnet pulls the nail up, clink", color: C.base, accent: STEEL.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="field" opacity="0" fill="none" stroke="${C.base}" stroke-width="2" stroke-linecap="round"><path d="M4.5 16 Q2 20.5 4.5 25"/><path d="M43.5 16 Q46 20.5 43.5 25"/></g>
  ${solid(MAG, C, 1.4)}${gloss(18, 6.5, 12)}
  <path d="${POLE_L}" fill="${C.light}"/><path d="${POLE_R}" fill="${C.light}"/>
  <path data-part="nail" d="${NAIL}" fill="${STEEL.base}"/>
</svg>`,
  glyph: `
  <g data-part="field" opacity="0"><path d="M3.6 16.2 Q1 20.5 3.6 24.8 L5.4 23.8 Q3.3 20.5 5.4 17.2 Z"/><path d="M44.4 16.2 Q47 20.5 44.4 24.8 L42.6 23.8 Q44.7 20.5 42.6 17.2 Z"/></g>
  <path d="${MAG}"/><path class="ko" d="M8 25 H17 V26.5 H8 Z"/><path class="ko" d="M31 25 H40 V26.5 H31 Z"/>
  <g data-part="nail"><path class="gap" d="${NAIL}"/><path d="${NAIL}"/></g>`,
  line: `
  <g data-part="field" opacity="0"><path d="M4.5 16 Q2 20.5 4.5 25"/><path d="M43.5 16 Q46 20.5 43.5 25"/></g>
  <path class="s" d="${MAG}"/><path class="s lt" d="${POLE_L}"/><path class="s lt" d="${POLE_R}"/>
  <path data-part="nail" class="s ac" d="${NAIL}"/>`,
  parts: { field: null, nail: null },
  motion: [
    // Field lines flicker on, then the nail jumps 4.5 up and hits the poles at 300 ms -> clink there.
    { verb: "light", glow: "field", hold: 500, tone: "none" },
    { verb: "slide", part: "nail", by: [0, -4.5], material: "none", hold: 400, sfx: "clink", sfxAt: 300, delay: 80 },
  ],
  pen: { 2: [45.8, 7.4], 5: [31.4, 6.7] },
};
