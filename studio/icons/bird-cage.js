import { solid, gloss } from "./kit.js";
const C = { base: "#26B5A6", shade: "#14897D", light: "#D4F4EF", bird: "#FFC93C", birdShade: "#DB9D12", beak: "#FF8A3D" };
// Domed bird cage hung from a ring: a dome with two bars, a perch, a deep base tray,
// a canary sitting on the perch. The cage swings on its hook and the canary chirps.
const DOME = "M10 37 V22 A14 13.5 0 0 1 38 22 V37 Z";
const BASE = "M7 37 A1.5 1.5 0 0 1 8.5 35.5 H39.5 A1.5 1.5 0 0 1 41 37 V40 A2.5 2.5 0 0 1 38.5 42.5 H9.5 A2.5 2.5 0 0 1 7 40 Z";
const RING = "M20.5 6.8 A3.5 3.5 0 1 1 27.5 6.8 A3.5 3.5 0 1 1 20.5 6.8 Z M22.4 6.8 A1.6 1.6 0 1 0 25.6 6.8 A1.6 1.6 0 1 0 22.4 6.8 Z";
const BIRD = "M12.2 32 L17.6 27.4 C18.2 23.4 20.6 21.2 24 21 C24.6 17.6 27 15.9 29.6 16.4 C31.6 16.8 32.8 18.2 33 19.9 L36.2 21.4 L32.8 22.8 C32.4 28.2 29 31.6 23.8 31.6 Z";
export default {
  name: "bird-cage", label: "Bird cage", group: "Pets & farm", story: "Cage swings on its hook, canary chirps", color: C.base, accent: C.bird,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="cage">
    <path d="${RING}" fill="${C.shade}" fill-rule="evenodd"/>
    <path d="${DOME}" fill="${C.light}"/>
    <path d="M10 37 V22 A14 13.5 0 0 1 38 22 V37 H35.5 V22 A11.5 11 0 0 0 12.5 22 V37 Z" fill="${C.base}"/>
    <rect x="16.4" y="12.5" width="2.2" height="24" rx="1.1" fill="${C.base}"/><rect x="29.4" y="12.5" width="2.2" height="24" rx="1.1" fill="${C.base}"/>
    <rect class="dt" x="22.9" y="9" width="2.2" height="27" rx="1.1" fill="${C.base}" opacity=".6"/>
    <rect x="12" y="31.5" width="24" height="2" rx="1" fill="${C.shade}"/>
    <g data-part="bird">${solid(BIRD, { base: C.bird, shade: C.birdShade }, 1)}
      <path d="M32.9 19.6 L36.2 21.4 L32.8 22.8 Z" fill="${C.beak}"/>
      <circle cx="29" cy="20" r="1.4" fill="#3B2A24"/>
      <path class="dt" d="M18.5 27 C21.5 25 25.5 25.6 27.2 28" fill="none" stroke="${C.birdShade}" stroke-width="1.6" stroke-linecap="round"/></g>
    ${solid(BASE, C, 1.2)}
    ${gloss(12, 37.5, 8)}</g>
</svg>`,
  glyph: `
  <g data-part="cage"><path d="${RING}" fill-rule="evenodd"/>
    <path d="M10 37 V22 A14 13.5 0 0 1 38 22 V37 H35.5 V22 A11.5 11 0 0 0 12.5 22 V37 Z"/>
    <rect x="16.3" y="12" width="2.4" height="25" rx="1.2"/><rect x="29.3" y="12" width="2.4" height="25" rx="1.2"/>
    <g data-part="bird"><path class="gap" d="${BIRD}"/><path d="${BIRD}"/><circle class="ko" cx="29" cy="20" r="1.5"/></g>
    <path class="gap" d="${BASE}"/><path d="${BASE}"/></g>`,
  line: `
  <g data-part="cage"><path class="s" d="M20 9.5 V7.5 A4 4 0 0 1 28 7.5 V9.5 Z"/>
    <path class="s lt" d="${DOME}"/>
    <path d="M17.5 13 V36 M30.5 13 V36"/>
    <g data-part="bird"><path class="s ac" d="${BIRD}"/><circle class="dot" cx="28.6" cy="20.6" r="1"/></g>
    <path class="s" d="${BASE}"/></g>`,
  parts: { cage: null, bird: "cage" },
  face: { part: "bird", x: 28.6, y: 21, s: 0.6 },
  motion: [
    { verb: "ring", part: "cage", pivot: [24, 4], style: "swing", amp: 8, cycles: 2, tone: "none", sfx: "none" },
    { verb: "pop", sfx: "chirp", part: "bird", scale: 1.1, beats: 2, gap: 80, origin: "50% 100%", tone: "none", delay: 100 },
  ],
  pen: { 1: [62.6, 7.1], 5: "M8.3 39 L39.7 39" },
};
