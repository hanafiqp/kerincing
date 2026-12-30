import { solid } from "./kit.js";
const C = { base: "#3D8BFF", shade: "#2563D9", light: "#E3EEFF", accent: "#FFC21A", accentShade: "#D99A00" };
const disc = (cx, cy, r) => `M${cx - r} ${cy} A${r} ${r} 0 1 0 ${cx + r} ${cy} A${r} ${r} 0 1 0 ${cx - r} ${cy} Z`;
const X = 24, Y = 26, R = 18;
const BALL = disc(X, Y, R);
// Three seams swirl out from the centre at 120 degrees, splitting the ball into
// a yellow panel (top right), a cream panel (left) and the blue body (bottom).
const P_TOP = [24, 8], P_RIGHT = [39.59, 35], P_LEFT = [8.41, 35];
const Q_TOP = [32, 16], Q_RIGHT = [28.66, 37.93], Q_LEFT = [11.34, 24.07];
const YELLOW = `M${X} ${Y} Q${Q_TOP} ${P_TOP} A${R} ${R} 0 0 1 ${P_RIGHT} Q${Q_RIGHT} ${X} ${Y} Z`;
const CREAM = `M${X} ${Y} Q${Q_LEFT} ${P_LEFT} A${R} ${R} 0 0 1 ${P_TOP} Q${Q_TOP} ${X} ${Y} Z`;
export default {
  name: "volleyball", label: "Volleyball", group: "Sports", story: "Ball is bumped up, spins, drops back", color: C.base, accent: C.accent,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="ball">${solid(BALL, C, 1.6)}
    <g data-part="roll"><path d="${YELLOW}" fill="${C.accent}"/><path d="${CREAM}" fill="${C.light}"/></g>
    <path class="hl" d="M12 22 A12.5 12.5 0 0 1 16 15.5" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="2.2" stroke-linecap="round"/></g>
</svg>`,
  glyph: `
  <g data-part="ball"><path d="${BALL}"/>
    <g data-part="roll"><path class="t2" d="${YELLOW}"/><path class="ko" d="${CREAM}"/></g></g>`,
  line: `
  <g data-part="ball"><path class="s" d="${BALL}"/>
    <g data-part="roll"><path class="s ac" d="${YELLOW}"/><path class="s lt" d="${CREAM}"/></g></g>`,
  parts: { ball: null, roll: "ball" },
  motion: [
    { verb: "slide", sfx: "pop", part: "ball", by: [0, -7], hold: 80, material: "none" },
    { verb: "spin", part: "roll", pivot: [X, Y], turns: 1, dir: -1, duration: 800, sound: "none" },
  ],
  pen: { 0: [29.6, 7.4], 2: [5.6, 5.9] },
};
