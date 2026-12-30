import { solid, gloss } from "./kit.js";
const C = { base: "#FFC93C", shade: "#E0A100", light: "#FFF0B8", beak: "#FF8A3D", beakShade: "#E06A1E", water: "#4FB6F2" };
// Side view, facing right: a round boat of a body with a perky tail, a big head and a beak.
const BODY = "M6.5 22 C9.5 23 12 25.5 16 26 H32 C38 26 41.5 29 41.5 33 C41.5 38.5 35 41.5 25 41.5 C14 41.5 8 38.5 7.5 32 C7.3 28 6.5 25 6.5 22 Z";
const WING = "M16.5 30.5 C20.5 28.5 26.5 29 28.5 31.8 C25.5 35.5 19.5 35.5 16.5 30.5 Z";
const HEAD = "M22 17 A8 8 0 1 1 38 17 A8 8 0 1 1 22 17 Z";
const BEAK = "M36.5 17.2 C39.5 16 43.5 16.6 43.5 18.8 C43.5 21 39.5 22.2 36.5 21 Z";
export default {
  name: "rubber-duck", label: "Rubber duck", group: "Spa & wellness", story: "Duck bobs on the water, head wobbles, squeak", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <path class="dt" d="M3.5 42.5 Q7.5 40.5 11.5 42.5 T19.5 42.5 T27.5 42.5 T35.5 42.5 T43.5 42.5" fill="none" stroke="${C.water}" stroke-width="2" stroke-linecap="round"/>
  <g data-part="duck">${solid(BODY, C, 1.6)}
    <path d="${WING}" fill="${C.shade}"/>
    ${gloss(11, 31, 4)}
    <g data-part="head">${solid(HEAD, C, 1.2)}
      ${solid(BEAK, { base: C.beak, shade: C.beakShade }, 1)}
      <circle cx="31.5" cy="14.5" r="1.6" fill="#2B2340"/><circle class="dt" cx="32" cy="14" r=".5" fill="#fff"/>
      <circle class="dt" cx="29" cy="19.5" r="1.4" fill="#FF8FA3" opacity=".6"/></g></g>
</svg>`,
  glyph: `
  <rect class="dt" x="4" y="42" width="40" height="1.8" rx=".9"/>
  <g data-part="duck"><path d="${BODY}"/><path class="ko" d="${WING}"/>
    <g data-part="head"><path class="gap" d="${HEAD}"/><path d="${HEAD}"/><path class="gap" d="${BEAK}"/><path d="${BEAK}"/>
      <circle class="ko" cx="31.5" cy="14.5" r="1.5"/></g></g>`,
  line: `
  <path class="dt" d="M3.5 43.5 Q7.5 41.5 11.5 43.5 T19.5 43.5 T27.5 43.5 T35.5 43.5 T43.5 43.5"/>
  <g data-part="duck"><path class="s" d="${BODY}"/><path d="M17 31 C21 29.5 26 30 28 32.3"/>
    <g data-part="head"><path class="s" d="${HEAD}"/><path class="s" d="${BEAK}"/><circle class="dot" cx="31.5" cy="14.5" r="1"/></g></g>`,
  parts: { duck: null, head: "duck" },
  face: { part: "head", x: 30, y: 16, s: 0.6 },
  motion: [{ verb: "ring", sfx: "squeak", part: "duck", pivot: [24, 41.5], amp: 8, cycles: 3, tone: "bell", pitch: 1760, lag: { part: "head", pivot: [29, 24.5], amp: 10 } }],
  pen: { 1: [33.2, 6.6] },
};
