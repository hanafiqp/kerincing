import { solid, gloss } from "./kit.js";
const C = { base: "#E5484D", shade: "#B42A32", light: "#FFD5D6", trim: "#FFF4E6", trimShade: "#E6D3BF", hay: "#F7C948", hayShade: "#D9A520" };
// Red barn from the front: a gambrel roof, a hayloft window, two big cream doors with cross braces.
// The doors swing open on their outer hinges, showing hay inside, and a cow moos.
const BARN = "M6 22 L11.5 11.5 L24 5 L36.5 11.5 L42 22 V41 A2 2 0 0 1 40 43 H8 A2 2 0 0 1 6 41 Z";
const WIN = "M20.5 13 A1.5 1.5 0 0 1 22 11.5 H26 A1.5 1.5 0 0 1 27.5 13 V18.5 H20.5 Z";
const OPENING = "M13.5 25 H34.5 V43 H13.5 Z";
const DOOR_L = "M13.5 25 H24 V43 H13.5 Z";
const DOOR_R = "M24 25 H34.5 V43 H24 Z";
const brace = (a, b) => `M${a - 0.9} 27.5 H${a + 0.9} L${b + 0.9} 40.5 H${b - 0.9} Z`;   // one diagonal door brace
export default {
  name: "barn", label: "Barn", group: "Pets & farm", story: "Barn doors swing open on the hay: moo", color: C.base, accent: C.hay,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(BARN, C, 1.4)}
  <path d="M6 21 L11.5 10.5 L24 4 L36.5 10.5 L42 21 V23 L36 12.6 L24 6.4 L12 12.6 L6 23 Z" fill="${C.trim}"/>
  <rect x="6" y="22" width="36" height="2" fill="${C.shade}"/>
  <path d="${WIN}" fill="${C.trim}"/>
  <path d="${OPENING}" fill="${C.hay}"/>
  <path class="dt" d="M15.5 40 L19 34 M22 41 L25 33 M29 40 L32.5 35" stroke="${C.hayShade}" stroke-width="1.6" stroke-linecap="round"/>
  <g data-part="doorL"><path d="${DOOR_L}" fill="${C.trim}"/>
    <path d="M15 26.5 L22.5 41.5 M22.5 26.5 L15 41.5" stroke="${C.base}" stroke-width="1.8" stroke-linecap="round"/></g>
  <g data-part="doorR"><path d="${DOOR_R}" fill="${C.trimShade}"/>
    <path d="M25.5 26.5 L33 41.5 M33 26.5 L25.5 41.5" stroke="${C.base}" stroke-width="1.8" stroke-linecap="round"/></g>
  ${gloss(9, 27, 3)}
</svg>`,
  glyph: `
  <path d="${BARN}"/><path class="ko" d="${WIN}"/><path class="ko" d="${OPENING}"/>
  <path d="M16 43 C16.5 37.5 20 35 24 35 C28 35 31.5 37.5 32 43 Z"/>
  <g data-part="doorL"><path class="gap" d="${DOOR_L}"/><path d="${DOOR_L}"/><path class="ko" d="${brace(16, 21.5)}"/><path class="ko" d="${brace(21.5, 16)}"/></g>
  <g data-part="doorR"><path class="gap" d="${DOOR_R}"/><path d="${DOOR_R}"/><path class="ko" d="${brace(26.5, 32)}"/><path class="ko" d="${brace(32, 26.5)}"/></g>`,
  line: `
  <path class="s" d="${BARN}"/><path d="M6.5 22 H41.5"/><path class="s lt" d="${WIN}"/>
  <path class="s ac" d="${OPENING}"/>
  <g data-part="doorL"><path class="s lt" d="${DOOR_L}"/><path d="M16.5 28 L21 40 M21 28 L16.5 40"/></g>
  <g data-part="doorR"><path class="s lt" d="${DOOR_R}"/><path d="M27 28 L31.5 40 M31.5 28 L27 40"/></g>`,
  parts: { doorL: null, doorR: null },
  face: { x: 24, y: 21, s: 0.8 },
  motion: [
    { verb: "open", sfx: "moo", sfxAt: 220, part: "doorL", hinge: [13.5, 34], mode: "fold", axis: "x", fold: 0.12, hold: 900, material: "hard" },
    { verb: "open", sfx: "none", part: "doorR", hinge: [34.5, 34], mode: "fold", axis: "x", fold: 0.12, hold: 900, material: "hard" },
  ],
  pen: { 0: [36.8, 7.4] },
};
