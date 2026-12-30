import { solid } from "./kit.js";
const C = { base: "#93A3BC", shade: "#6D7D96", light: "#E6ECF5", sun: "#FFB23F", sunShade: "#E08A12" };
// A latticed stupa from the upper terraces of Borobudur: a bell-shaped dome with diamond openings,
// a square harmika and a pinnacle, on a stepped base. The morning sun rises behind it.
const BASE = "M6.5 37 H41.5 A1.5 1.5 0 0 1 43 38.5 V41.5 A1.5 1.5 0 0 1 41.5 43 H6.5 A1.5 1.5 0 0 1 5 41.5 V38.5 A1.5 1.5 0 0 1 6.5 37 Z";
const BELL = "M9 37 C9.5 31 11 27 13.5 24 C16 20.5 19.5 18.5 24 18.5 C28.5 18.5 32 20.5 34.5 24 C37 27 38.5 31 39 37 Z";
const TOP = "M20.4 13 H27.6 V18.8 H20.4 Z M21.6 13 L23.2 5 A0.8 0.8 0 0 1 24.8 5 L26.4 13 Z";
const dia = (cx, cy, r = 2.4) => `M${cx} ${cy - r} L${cx + r * 0.75} ${cy} L${cx} ${cy + r} L${cx - r * 0.75} ${cy} Z`;
const HOLES = [dia(16.5, 30.5), dia(24, 30.5), dia(31.5, 30.5)].join(" ");
const SUN = "M30 17 A5.5 5.5 0 1 1 41 17 A5.5 5.5 0 1 1 30 17 Z";
export default {
  name: "stupa", label: "Stupa", group: "Indonesia", story: "Sun rises behind the stupa", color: C.base, accent: C.sun,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="sun">${solid(SUN, { base: C.sun, shade: C.sunShade }, 0)}
    <g data-part="rays" opacity="0" stroke="${C.sun}" stroke-width="2" stroke-linecap="round"><path d="M35.5 8 V6"/><path d="M42 11 L43.5 9.6"/><path d="M44 17 H46"/></g></g>
  ${solid(TOP, C, 1)}
  ${solid(BELL, C, 1.4)}
  <path d="${HOLES}" fill="${C.shade}"/>
  <path class="dt" d="${[dia(20, 24.5, 1.8), dia(28, 24.5, 1.8)].join(" ")}" fill="${C.shade}"/>
  <path class="hl" d="M13 33 C13 29 14.4 26.5 16 24.6" fill="none" stroke="#fff" stroke-opacity=".4" stroke-width="2" stroke-linecap="round"/>
  ${solid(BASE, C, 1.2)}
  <rect class="dt" x="5" y="39.4" width="38" height="1.4" fill="${C.shade}" opacity=".6"/>
</svg>`,
  glyph: `
  <g data-part="sun"><path d="${SUN}"/><g data-part="rays" opacity="0"><rect x="34.7" y="5.4" width="1.6" height="3.2" rx=".8"/><rect x="41.4" y="9.5" width="3" height="1.6" rx=".8" transform="rotate(-45 42.9 10.3)"/><rect x="43.6" y="16.2" width="3" height="1.6" rx=".8"/></g></g>
  <path class="gap" d="${TOP}"/><path d="${TOP}"/>
  <path class="gap" d="${BELL}"/><path d="${BELL}"/><path class="ko" d="${HOLES}"/>
  <path class="gap" d="${BASE}"/><path d="${BASE}"/>`,
  line: `
  <g data-part="sun"><path class="s ac" d="${SUN}"/><g data-part="rays" opacity="0"><path d="M35.5 8.5 V6"/><path d="M42 11 L43.5 9.6"/><path d="M43.5 17 H46"/></g></g>
  <path class="s" d="${TOP}"/><path class="s" d="${BELL}"/><path class="s lt" d="${HOLES}"/><path class="s" d="${BASE}"/>`,
  parts: { sun: null, rays: "sun" },
  motion: [
    { verb: "slide", sfx: "grow", part: "sun", by: [0, -5], hold: 700, material: "whoosh" },
    { verb: "light", glow: "rays", hold: 450, tone: "none", delay: 220 },
  ],
  pen: { 5: [43.4, 6.1], 6: "M16.13 30 L16.72 30.79 L16.72 30.21 L16.13 31 M23.63 30 L24.22 30.79 L24.22 30.21 L23.63 31 M31.13 30 L31.72 30.79 L31.72 30.21 L31.13 31", 7: "M6.3 40 L41.7 40" },
};
