import { solid, gloss } from "./kit.js";
const C = { base: "#14B8A6", shade: "#0E8A7C", light: "#CCF5EF" };
const CX = 24, CY = 19.5;
const disc = (r) => `M${CX - r} ${CY} A${r} ${r} 0 1 0 ${CX + r} ${CY} A${r} ${r} 0 1 0 ${CX - r} ${CY} Z`;
// Guard ring (outer r 15.5, inner r 12.5) around a light disc.
const RING = `${disc(15.5)} ${disc(12.5)}`;
const BASE = "M15.5 38.5 H32.5 A2.5 2.5 0 0 1 35 41 A2.5 2.5 0 0 1 32.5 43.5 H15.5 A2.5 2.5 0 0 1 13 41 A2.5 2.5 0 0 1 15.5 38.5 Z";
const NECK = `x="21.5" y="33" width="5" height="7" rx="2"`;
const BLADE = `M${CX} ${CY} C21 17 20.6 12.5 22.8 10.6 C24.3 9.4 27 9.9 27.3 12.4 C27.6 15.4 26 18 ${CX} ${CY} Z`;
// Line layer: bigger blades (same shape scaled 1.3 round the hub) fill the cream guard, so the fan reads teal in fun.
const BLADE_L = `M${CX} ${CY} C20.1 16.25 19.58 10.4 22.44 7.93 C24.39 6.37 27.9 7.02 28.29 10.27 C28.68 14.17 26.6 17.55 ${CX} ${CY} Z`;
const blades = (attrs = "", d = BLADE) => [0, 120, 240].map((a) => `<path${attrs} d="${d}" transform="rotate(${a} ${CX} ${CY})"/>`).join("");
const spokes = [0, 45, 90, 135].map((a) => `<rect class="dt" x="${CX - 0.6}" y="${CY - 12.5}" width="1.2" height="25" fill="${C.base}" opacity=".35" transform="rotate(${a} ${CX} ${CY})"/>`).join("");
export default {
  name: "desk-fan", label: "Desk fan", group: "Office & tech", story: "Blades whirl up and spin down", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <rect ${NECK} fill="${C.shade}"/>
  ${solid(BASE, C, 1.4)}
  <path d="${disc(12.5)}" fill="${C.light}"/>${spokes}
  <g data-part="blades">${blades(` fill="${C.base}"`)}<path d="${disc(2.8)}" fill="${C.shade}"/></g>
  ${solid(RING, C, 1.4).replace(/<path /g, '<path fill-rule="evenodd" ')}
  ${gloss(14, 8, 6)}
</svg>`,
  glyph: `
  <rect ${NECK}/><path d="${BASE}"/>
  <path d="${disc(15.5)}"/><path class="ko" d="${disc(12.5)}"/>
  <g data-part="blades">${blades()}<path class="ko" d="${disc(1.4)}"/></g>`,
  line: `
  <rect class="s" ${NECK}/><path class="s" d="${BASE}"/>
  <path class="s lt" d="${disc(15.5)}"/>
  <g data-part="blades">${blades(' class="s"', BLADE_L)}</g>`,
  parts: { blades: null },
  motion: [{ verb: "spin", part: "blades", pivot: [CX, CY], turns: 2, duration: 1100, sound: "whoosh" }],
  pen: { 1: "M33.7 41 L14.3 41", 2: [54.2, 6.9], 3: "M25.34 17.96 L24.78 14.59 Q24.44 12.54 24.89 10.51 L25.34 8.48", 4: "M25.34 17.96 L24.78 14.59 Q24.44 12.54 24.89 10.51 L25.34 8.48", 5: "M25.34 17.96 L24.78 14.59 Q24.44 12.54 24.89 10.51 L25.34 8.48" },
};
