import { solid, gloss } from "./kit.js";
const C = { base: "#26B5A6", shade: "#14897D", light: "#D4F4EF", bird: "#FFC93C", birdShade: "#DB9D12", beak: "#FF8A3D" };
// Domed bird cage hung from a ring: a dome with two bars, a perch, a deep base tray,
// a canary sitting on the perch. The cage swings on its hook and the canary chirps.
const DOME = "M10 37 V22 A14 13.5 0 0 1 38 22 V37 Z";
const BASE = "M7 37 A1.5 1.5 0 0 1 8.5 35.5 H39.5 A1.5 1.5 0 0 1 41 37 V40 A2.5 2.5 0 0 1 38.5 42.5 H9.5 A2.5 2.5 0 0 1 7 40 Z";
const RING = "M20.5 6.8 A3.5 3.5 0 1 1 27.5 6.8 A3.5 3.5 0 1 1 20.5 6.8 Z M22.4 6.8 A1.6 1.6 0 1 0 25.6 6.8 A1.6 1.6 0 1 0 22.4 6.8 Z";
const BIRD = "M14.5 31.5 L19.2 27.6 C19.7 24.4 21.8 22.6 24.8 22.6 C25.3 20 27.2 18.7 29.2 19.1 C30.6 19.4 31.4 20.4 31.6 21.6 L34.4 23 L31.4 24 C31 28.2 28.4 31 24.2 31 Z";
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
      <path d="M31.4 21.4 L34.4 23 L31.4 24 Z" fill="${C.beak}"/>
      <circle cx="28.4" cy="21.7" r="1.2" fill="#3B2A24"/>
      <path class="dt" d="M19.5 27 C22 25.5 25.5 26 27 28" fill="none" stroke="${C.birdShade}" stroke-width="1.6" stroke-linecap="round"/></g>
    ${solid(BASE, C, 1.2)}
    ${gloss(12, 37.5, 8)}</g>
</svg>`,
  glyph: `
  <g data-part="cage"><path d="${RING}" fill-rule="evenodd"/>
    <path d="M10 37 V22 A14 13.5 0 0 1 38 22 V37 H35.5 V22 A11.5 11 0 0 0 12.5 22 V37 Z"/>
    <rect x="16.3" y="12" width="2.4" height="25" rx="1.2"/><rect x="29.3" y="12" width="2.4" height="25" rx="1.2"/>
    <g data-part="bird"><path class="gap" d="${BIRD}"/><path d="${BIRD}"/><circle class="ko" cx="28.4" cy="21.7" r="1.2"/></g>
    <path class="gap" d="${BASE}"/><path d="${BASE}"/></g>`,
  line: `
  <g data-part="cage"><path class="s" d="${RING}" fill-rule="evenodd"/>
    <path class="s lt" d="${DOME}"/>
    <path d="M17.5 13 V36 M30.5 13 V36"/>
    <g data-part="bird"><path class="s ac" d="${BIRD}"/><circle class="dot" cx="28.4" cy="21.7" r="1"/></g>
    <path class="s" d="${BASE}"/></g>`,
  parts: { cage: null, bird: "cage" },
  face: { part: "bird", x: 27, y: 23, s: 0.6 },
  motion: [
    { verb: "ring", part: "cage", pivot: [24, 4], style: "swing", amp: 8, cycles: 2, tone: "none", sfx: "none" },
    { verb: "pop", sfx: "chirp", part: "bird", scale: 1.18, beats: 2, gap: 80, origin: "50% 100%", tone: "none", delay: 100 },
  ],
};
