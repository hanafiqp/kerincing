import { solid } from "./kit.js";
const C = { base: "#FF4D5E", shade: "#D42F44", light: "#FFDDE1", wood: "#E9A24C", woodShade: "#C07A2A" };
const disc = (cx, cy, r) => `M${cx - r} ${cy} A${r} ${r} 0 1 0 ${cx + r} ${cy} A${r} ${r} 0 1 0 ${cx - r} ${cy} Z`;
// Table tennis bat drawn upright (round rubber face, wooden handle), leaned 20 degrees left around the handle end.
const TILT = `transform="rotate(-20 24 43)"`;
const HEAD = disc(24, 16, 11.5);
const HANDLE = "M21.3 25 H26.7 V40.5 A2.7 2.7 0 0 1 21.3 40.5 Z";
const BALL = disc(37.5, 15, 4.6);
export default {
  name: "ping-pong", label: "Ping pong", group: "Sports", story: "Bat swings, the ball pops off it", color: C.base, accent: C.wood,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="paddle"><g ${TILT}>
    ${solid(HANDLE, { base: C.wood, shade: C.woodShade }, 1)}
    ${solid(HEAD, C, 1.5)}
    <path class="dt" d="M16.5 21.5 A9 9 0 0 1 15.5 12" fill="none" stroke="${C.shade}" stroke-width="1.6" stroke-linecap="round"/>
    <path class="hl" d="M18.5 10.5 A8 8 0 0 1 24 8.2" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="2" stroke-linecap="round"/></g></g>
  <g data-part="ball"><circle class="sh" cx="37.5" cy="16" r="4.6" fill="#E3D3BF"/><path d="${BALL}" fill="#FFF8EC"/></g>
</svg>`,
  glyph: `
  <g data-part="paddle"><g ${TILT}><path d="${HANDLE}"/><path class="gap" d="${HEAD}"/><path d="${HEAD}"/></g></g>
  <g data-part="ball"><path d="${BALL}"/></g>`,
  line: `
  <g data-part="paddle"><g ${TILT}><path class="s ac" d="${HANDLE}"/><path class="s" d="${HEAD}"/></g></g>
  <g data-part="ball"><path class="s lt" d="${BALL}"/></g>`,
  parts: { paddle: null, ball: null },
  motion: [
    { verb: "ring", part: "paddle", pivot: [24, 43], style: "swing", amp: 20, cycles: 1, tone: "none", sfx: "none" },
    { verb: "slide", sfx: "pop", part: "ball", by: [3, -8], hold: 90, material: "none", delay: 150 },
  ],
  pen: { 0: "M24 26.3 L24 41.9", 1: [35.6, 6.2] },
};
