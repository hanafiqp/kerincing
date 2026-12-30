import { solid } from "./kit.js";
const C = { base: "#3CBF6A", shade: "#259A4E", light: "#DDF5E4", flag: "#FF4F5E", flagShade: "#D6303F", pole: "#F4EBDD" };
const disc = (cx, cy, r) => `M${cx - r} ${cy} A${r} ${r} 0 1 0 ${cx + r} ${cy} A${r} ${r} 0 1 0 ${cx - r} ${cy} Z`;
// Putting green: a wide oval of turf with the hole on the right, the flag pin standing in it.
const TURF = "M4 37.5 C4 32.5 13 29.5 24 29.5 C35 29.5 44 32.5 44 37.5 C44 42.2 35 44 24 44 C13 44 4 42.2 4 37.5 Z";
const HOLE = "M27 37 A4.5 1.8 0 0 0 36 37";
const POLE = "M31.5 36.5 V5";
const FLAG = "M32 4.5 L43 9.3 A1.3 1.3 0 0 1 43 11.7 L32 16.5 Z";
const BALL = disc(14, 35, 3.8);
export default {
  name: "golf", label: "Golf", group: "Sports", story: "Ball rolls to the hole, flag waves, crowd cheers", color: C.base, accent: C.flag,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(TURF, C, 1.4)}
  <ellipse cx="31.5" cy="37" rx="4.5" ry="1.8" fill="${C.shade}"/>
  <path d="${POLE}" stroke="${C.pole}" stroke-width="2" stroke-linecap="round"/>
  <g data-part="flag">${solid(FLAG, { base: C.flag, shade: C.flagShade }, 1)}</g>
  <g data-part="ball"><circle class="sh" cx="14" cy="35.8" r="3.8" fill="${C.shade}"/><path d="${BALL}" fill="#fff"/>
    <circle class="dt" cx="13" cy="34" r=".7" fill="${C.light}"/></g>
</svg>`,
  glyph: `
  <path d="${TURF}"/><ellipse class="ko" cx="31.5" cy="37" rx="4.5" ry="1.8"/>
  <rect x="30.5" y="4.5" width="2" height="31" rx="1"/>
  <g data-part="flag"><path d="${FLAG}"/></g>
  <g data-part="ball"><path class="gap" d="${BALL}"/><path class="ko" d="${BALL}"/></g>`,
  line: `
  <path class="s" d="${TURF}"/><path d="${HOLE}"/><path d="${POLE}"/>
  <g data-part="flag"><path class="s ac" d="${FLAG}"/></g>
  <g data-part="ball"><path class="s lt" d="${BALL}"/></g>`,
  parts: { flag: null, ball: null },
  motion: [
    { verb: "slide", part: "ball", by: [13, 0.8], hold: 650, material: "none" },
    { verb: "ring", sfx: "cheer", part: "flag", pivot: [32, 10.5], style: "swing", amp: 14, cycles: 2, tone: "none", delay: 260 },
  ],
  pen: { 0: [36.2, 6.6], 3: "M31.5 5 L32.85 5.86 M42.72 10.72 L32.85 5.86 L32.08 15.5" },
};
