import { solid } from "./kit.js";
const C = { base: "#3D8BFF", shade: "#2566D6", light: "#FFF6E3", hand: "#1B3A73" };
const LAND = { base: "#5CC45A", shade: "#3E9C3D" };
const disc = (cx, cy, r) => `M${cx - r} ${cy} A${r} ${r} 0 1 0 ${cx + r} ${cy} A${r} ${r} 0 1 0 ${cx - r} ${cy} Z`;
// Blue globe with two green land masses, and a small clock badge on its lower right.
// The globe swivels (land flips across the middle) and the badge's hand ticks on an hour per zone.
const GLOBE = disc(22, 22, 17);
const LAND_A = "M11 12.5 C13.5 10 17.5 10.5 18.5 13 C19.4 15.5 17 17 17.4 20 C17.8 23.5 15.8 26.5 13.6 25.8 C11.4 25 12.2 21.4 10.4 19.4 C8.6 17.4 9 14.2 11 12.5 Z";
const LAND_B = "M25.5 10 C29 8.6 32.6 10.2 33.8 13 C34.8 15.8 32 17.6 29.6 17.4 C27.4 17.2 26.6 19.6 24.8 18.8 C22.8 17.8 23.2 11.2 25.5 10 Z";
const BADGE = disc(35, 35, 8.5);
const FACE = disc(35, 35, 6.6);
export default {
  name: "world-clock", label: "World clock", group: "Time", story: "Globe swivels, the hour ticks on", color: C.base, accent: LAND.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(GLOBE, C)}
  <path class="dt" d="M5.6 23.5 H38.4" stroke="${C.shade}" stroke-width="1.2" opacity=".5"/>
  <g data-part="land"><path d="${LAND_A}" fill="${LAND.base}"/><path d="${LAND_B}" fill="${LAND.base}"/></g>
  <path class="hl" d="M9.5 28 A13 13 0 0 0 14 33" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width="2" stroke-linecap="round"/>
  ${solid(BADGE, { base: C.hand, shade: C.hand }, 1.2)}
  <path d="${FACE}" fill="${C.light}"/>
  <path d="M35 35 L38 36.6" stroke="${C.hand}" stroke-width="2" stroke-linecap="round"/>
  <path data-part="hand" d="M35 35 V30.4" stroke="${C.hand}" stroke-width="1.8" stroke-linecap="round"/>
  <circle cx="35" cy="35" r="1.4" fill="${C.hand}"/>
</svg>`,
  glyph: `
  <path d="${GLOBE}"/>
  <g data-part="land"><path class="ko" d="${LAND_A}"/><path class="ko" d="${LAND_B}"/></g>
  <path class="gap" d="${BADGE}"/><path d="${BADGE}"/><path class="ko" d="${FACE}"/>
  <rect x="34.1" y="34.1" width="4.6" height="1.8" rx=".9" transform="rotate(28 35 35)"/>
  <rect data-part="hand" x="34.1" y="30" width="1.8" height="5.9" rx=".9"/>`,
  line: `
  <path class="s" d="${GLOBE}"/>
  <g data-part="land"><path class="s ac" d="${LAND_A}"/><path class="s ac" d="${LAND_B}"/></g>
  <path class="s lt" d="${BADGE}"/>
  <path data-part="hand" d="M35 35 V30.5"/><circle class="dot" cx="35" cy="35" r="1.6"/>`,
  parts: { land: null, hand: null },
  motion: [
    { verb: "open", part: "land", hinge: [22, 22], mode: "fold", axis: "x", fold: -1, hold: 260, sfx: "swoosh" },
    { verb: "spin", part: "hand", pivot: [35, 35], style: "tick", step: 30, steps: 3, delay: 300 },
  ],
  pen: { 0: [78.2, 7.3] },
};
