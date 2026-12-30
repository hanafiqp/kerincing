import { solid, gloss } from "./kit.js";
const C = { base: "#FFB020", shade: "#DB8A00", light: "#FFF3D6", sign: "#3D8BFF", signShade: "#246AD6" };
// A bus stop: a round sign on a pole, next to a small shelter (roof, a frame with a glass back wall, a bench inside).
const POLE = `x="12" y="20" width="3.6" height="23" rx="1.4"`;
const SIGN = "M4.8 12.5 A9 9 0 1 0 22.8 12.5 A9 9 0 1 0 4.8 12.5 Z";
const ROOF = "M21.5 12 H42 A2 2 0 0 1 44 14 V16 A2 2 0 0 1 42 18 H21.5 A2 2 0 0 1 19.5 16 V14 A2 2 0 0 1 21.5 12 Z";
const BACK = "M26 18 H38 A1.5 1.5 0 0 1 39.5 19.5 V37 H24.5 V19.5 A1.5 1.5 0 0 1 26 18 Z";
const POSTS = "M21.5 17 H42.5 V41.5 A1.5 1.5 0 0 1 41 43 H23 A1.5 1.5 0 0 1 21.5 41.5 Z";
const BENCH = "M25.5 30 H38.5 A1.5 1.5 0 0 1 38.5 33 H25.5 A1.5 1.5 0 0 1 25.5 30 Z";
export default {
  name: "bus-stop", label: "Bus stop", group: "Maps & places", story: "Bus honks, the stop sign wobbles", color: C.base, accent: C.sign,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <rect ${POLE} fill="#8A95B0"/>
  <path d="${POSTS}" fill="${C.shade}"/>
  <path d="${BACK}" fill="${C.light}"/>
  ${solid(BENCH, C, 1)}
  ${solid(ROOF, C, 1.4)}
  <g data-part="sign">${solid(SIGN, { base: C.sign, shade: C.signShade }, 1.2)}
    <circle cx="13.8" cy="12.5" r="5.2" fill="${C.light}"/>
    <rect class="dt" x="11" y="10.3" width="5.6" height="4.4" rx="1.2" fill="${C.sign}"/></g>
  ${gloss(23, 13.5, 10)}
</svg>`,
  glyph: `
  <rect ${POLE}/>
  <path d="${POSTS}"/><path class="ko" d="${BACK}"/>
  <path class="gap" d="${BENCH}"/><path d="${BENCH}"/>
  <path class="gap" d="${ROOF}"/><path d="${ROOF}"/>
  <g data-part="sign"><path class="gap" d="${SIGN}"/><path d="${SIGN}"/><circle class="ko" cx="13.8" cy="12.5" r="5"/></g>`,
  line: `
  <path d="M13.8 21.5 V43"/>
  <path class="s" d="${POSTS}"/>
  <path class="s lt" d="${BACK}"/>
  <path d="M27 31.5 H37"/>
  <path class="s" d="${ROOF}"/>
  <g data-part="sign"><path class="s ac" d="${SIGN}"/><circle class="s lt" cx="13.8" cy="12.5" r="5"/></g>`,
  parts: { sign: null },
  motion: [{ verb: "ring", part: "sign", pivot: [13.8, 21.5], style: "rattle", amp: 14, cycles: 4, tone: "none", sfx: "horn" }],
  pen: { 1: [49.4, 6.6], 4: "M20.8 15 L42.7 15", 5: [30.8, 6.2] },
};
