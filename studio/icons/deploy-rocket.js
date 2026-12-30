import { solid } from "./kit.js";
const C = { base: "#FF6B5B", shade: "#D4483A" };
const A = { base: "#FFB020", shade: "#D98A00" };
// Drawn upright, then tilted 45 degrees to the right; parts move along the rocket.
const HULL = "M22.2 -1.2 A2.6 2.6 0 0 1 25.8 -1.2 C32 5 35 12.5 35 20 V30 A3 3 0 0 1 32 33 H16 A3 3 0 0 1 13 30 V20 C13 12.5 16 5 22.2 -1.2 Z";
const FINS = "M14 18 L6.6 25.6 A3 3 0 0 0 5.7 27.8 V36 A1.8 1.8 0 0 0 8.8 37.2 L14 32.5 H34 L39.2 37.2 A1.8 1.8 0 0 0 42.3 36 V27.8 A3 3 0 0 0 41.4 25.6 L34 18 Z"; // one piece, behind the hull
const FLAME = "M17.5 31 H30.5 C31.5 37.5 28.5 43 24 48 C19.5 43 16.5 37.5 17.5 31 Z";
export default {
  name: "deploy-rocket", label: "Deploy rocket", group: "Build & deploy", story: "Flame flares, the rocket shoots up", color: C.base, accent: A.base,
  body: "metal", size: 2.6,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g transform="rotate(45 24 24)"><g data-part="rocket"><g data-part="flame"><path d="${FLAME}" fill="${A.base}"/><path class="dt" d="M21 33 H27 C27.6 37 26 40 24 42.5 C22 40 20.4 37 21 33 Z" fill="#FFE9A8"/></g>
    <path d="${FINS}" fill="${A.shade}"/>${solid(HULL, C, 1)}<circle cx="24" cy="15.5" r="5" fill="#FFF8E8"/></g></g>
</svg>`,
  glyph: `
  <g transform="rotate(45 24 24)"><g data-part="rocket"><path data-part="flame" d="${FLAME}"/>
    <path class="gap" d="${FINS}"/><path d="${FINS}"/><path class="gap" d="${HULL}"/><path d="${HULL}"/><circle class="ko" cx="24" cy="15.5" r="5"/></g></g>`,
  line: `
  <g transform="rotate(45 24 24)"><g data-part="rocket"><path data-part="flame" class="s ac" d="${FLAME}"/>
    <path class="s ac" d="${FINS}"/><path class="s" d="${HULL}"/><circle class="s lt" cx="24" cy="15.5" r="5"/></g></g>`,
  parts: { rocket: null, flame: "rocket" },
  motion: [
    { verb: "light", glow: "flame", flicker: true, hold: 300, tone: "none", sfx: "none" },
    { verb: "slide", part: "rocket", by: [0, -7], hold: 180, material: "whoosh", sfx: "jet", delay: 160 },
  ],
  pen: { 1: [66.2, 7.2], 2: [5.6, 6.8] },
};
