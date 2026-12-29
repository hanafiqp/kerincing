import { solid, gloss } from "./kit.js";
const C = { base: "#FFB020", shade: "#DB8A00", light: "#FFF3D6", sign: "#3D8BFF", signShade: "#246AD6" };
// A bus stop: a round sign on a pole, next to a small shelter (roof, glass back wall, two posts, a bench).
const POLE = `x="12" y="18" width="3.6" height="25" rx="1.4"`;
const SIGN = "M5.8 12 A8 8 0 1 0 21.8 12 A8 8 0 1 0 5.8 12 Z";
const ROOF = "M21.5 12 H42 A2 2 0 0 1 44 14 V16 A2 2 0 0 1 42 18 H21.5 A2 2 0 0 1 19.5 16 V14 A2 2 0 0 1 21.5 12 Z";
const BACK = "M24.5 18 H39.5 V34 H24.5 Z";
const POSTS = "M21.5 18 H24.5 V42 A1 1 0 0 1 23.5 43 H22.5 A1 1 0 0 1 21.5 42 Z M39.5 18 H42.5 V42 A1 1 0 0 1 41.5 43 H40.5 A1 1 0 0 1 39.5 42 Z";
const BENCH = "M25.5 30 H38.5 A1.5 1.5 0 0 1 38.5 33 H25.5 A1.5 1.5 0 0 1 25.5 30 Z";
export default {
  name: "bus-stop", label: "Bus stop", group: "Maps & places", story: "Bus honks, the stop sign wobbles", color: C.base, accent: C.sign,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <rect ${POLE} fill="#8A95B0"/>
  <path d="${BACK}" fill="${C.light}"/>
  <path d="${POSTS}" fill="${C.shade}"/>
  ${solid(BENCH, C, 1)}
  ${solid(ROOF, C, 1.4)}
  <g data-part="sign">${solid(SIGN, { base: C.sign, shade: C.signShade }, 1.2)}
    <circle cx="13.8" cy="12" r="4.8" fill="${C.light}"/>
    <rect class="dt" x="11" y="9.6" width="5.6" height="4.4" rx="1.2" fill="${C.sign}"/></g>
  ${gloss(23, 13.5, 10)}
</svg>`,
  glyph: `
  <rect ${POLE}/>
  <path d="${POSTS}"/><path class="t2" d="${BACK}"/>
  <path class="gap" d="${BENCH}"/><path d="${BENCH}"/>
  <path class="gap" d="${ROOF}"/><path d="${ROOF}"/>
  <g data-part="sign"><path class="gap" d="${SIGN}"/><path d="${SIGN}"/><circle class="ko" cx="13.8" cy="12" r="4.4"/></g>`,
  line: `
  <path d="M13.8 20 V43"/>
  <path class="s lt" d="${BACK}"/>
  <path class="s" d="${POSTS}"/>
  <path class="s" d="${BENCH}"/>
  <path class="s" d="${ROOF}"/>
  <g data-part="sign"><path class="s ac" d="${SIGN}"/><circle class="s lt" cx="13.8" cy="12" r="4.2"/></g>`,
  parts: { sign: null },
  motion: [{ verb: "ring", part: "sign", pivot: [13.8, 20], style: "rattle", amp: 9, cycles: 4, tone: "none", sfx: "horn" }],
};
