import { solid } from "./kit.js";
const C = { base: "#FF5A5F", shade: "#D63B45", light: "#FFE0E1", ball: "#C6E83A", ballShade: "#9BBD17" };
const disc = (cx, cy, r) => `M${cx - r} ${cy} A${r} ${r} 0 1 0 ${cx + r} ${cy} A${r} ${r} 0 1 0 ${cx - r} ${cy} Z`;
// Racket drawn upright, then tilted 22 degrees left around the butt of the handle (24, 44).
const TILT = `transform="rotate(-22 24 44)"`;
const oval = (cx, cy, rx, ry) => `M${cx} ${cy - ry} C${cx + rx * 0.55} ${cy - ry} ${cx + rx} ${cy - ry * 0.5} ${cx + rx} ${cy} C${cx + rx} ${cy + ry * 0.55} ${cx + rx * 0.55} ${cy + ry} ${cx} ${cy + ry} C${cx - rx * 0.55} ${cy + ry} ${cx - rx} ${cy + ry * 0.55} ${cx - rx} ${cy} C${cx - rx} ${cy - ry * 0.5} ${cx - rx * 0.55} ${cy - ry} ${cx} ${cy - ry} Z`;
const HEAD = oval(24, 16, 11.5, 13);
const STRINGS = oval(24, 16, 7, 8.5);
const HANDLE = "M21.5 27 H26.5 V41.5 A2.5 2.5 0 0 1 24 44 A2.5 2.5 0 0 1 21.5 41.5 Z";
const GRIP = "M21.5 34 H26.5 V41.5 A2.5 2.5 0 0 1 24 44 A2.5 2.5 0 0 1 21.5 41.5 Z";
const BALL = disc(37.5, 32, 6.5);
const BALL_SEAM = "M33 27.3 C36.8 29.6 36.8 34.4 33 36.7";
export default {
  name: "tennis", label: "Tennis", group: "Sports", story: "Racket swings and smacks the ball away", color: C.base, accent: C.ball,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="racket"><g ${TILT}>
    <path d="${HANDLE}" fill="${C.base}"/><path d="${GRIP}" fill="${C.shade}"/>
    ${solid(HEAD, C, 1.4)}
    <path d="${STRINGS}" fill="${C.light}"/>
    <path class="dt" d="M24 9 V23 M18.5 16 H29.5" stroke="${C.shade}" stroke-width="1.6" stroke-linecap="round" opacity=".6"/></g></g>
  <g data-part="ball">${solid(BALL, { base: C.ball, shade: C.ballShade }, 1.2)}
    <path d="${BALL_SEAM}" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/></g>
</svg>`,
  glyph: `
  <g data-part="racket"><g ${TILT}>
    <path d="${HANDLE}"/><path d="${HEAD}"/><path class="ko" d="${STRINGS}"/></g></g>
  <g data-part="ball"><path d="${BALL}"/><path class="ko dt" d="M33.4 26.6 C37.8 29.2 37.8 34.8 33.4 37.4 L32.6 36 C35.8 34 35.8 30 32.6 28 Z"/></g>`,
  line: `
  <g data-part="racket"><g ${TILT}>
    <path class="s" d="${HANDLE}"/><path class="s" d="${HEAD}"/><path class="s lt" d="${STRINGS}"/></g></g>
  <g data-part="ball"><path class="s ac" d="${BALL}"/><path d="${BALL_SEAM}"/></g>`,
  parts: { racket: null, ball: null },
  motion: [
    { verb: "ring", sfx: "swoosh", part: "racket", pivot: [24, 44], style: "swing", amp: 22, cycles: 1, tone: "none" },
    { verb: "slide", sfx: "pop", part: "ball", by: [2, -10], hold: 120, material: "none", delay: 150 },
  ],
  pen: { 0: "M24 28.3 L24 42.7", 1: [13.4, 5.8] },
};
