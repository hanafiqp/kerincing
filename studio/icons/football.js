import { solid } from "./kit.js";
const C = { base: "#7C5CFF", shade: "#5A3BD9", light: "#ECE6FF" };
const disc = (cx, cy, r) => `M${cx - r} ${cy} A${r} ${r} 0 1 0 ${cx + r} ${cy} A${r} ${r} 0 1 0 ${cx - r} ${cy} Z`;
const X = 24, Y = 26, R = 18;
// Point at angle a (deg, 0 = right, y down) and radius r from the ball centre.
const at = (a, r) => [X + r * Math.cos((a * Math.PI) / 180), Y + r * Math.sin((a * Math.PI) / 180)].map((v) => +v.toFixed(2));
const ANG = [0, 1, 2, 3, 4].map((k) => -90 + k * 72);
// Soccer ball: a centre pentagon, with a seam running from each corner out to the edge.
const PENT = `M${ANG.map((a) => at(a, 7).join(" ")).join(" L")} Z`;
const SEAMS = ANG.map((a) => `M${at(a, 7).join(" ")} L${at(a, 12.5).join(" ")}`).join(" ");
const BALL = disc(X, Y, R);
export default {
  name: "football", label: "Football", group: "Sports", story: "Ball bounces up, spins and lands", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="ball">${solid(BALL, C, 1.6)}
    <g data-part="roll">
      <path d="${PENT}" fill="${C.light}"/>
      <path class="dt" d="${SEAMS}" fill="none" stroke="${C.shade}" stroke-width="1.8" stroke-linecap="round"/></g>
    <path class="hl" d="M12 22 A12.5 12.5 0 0 1 18.5 13.5" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="2.2" stroke-linecap="round"/></g>
</svg>`,
  glyph: `
  <g data-part="ball"><path d="${BALL}"/>
    <g data-part="roll"><path class="ko" d="${PENT}"/></g></g>`,
  line: `
  <g data-part="ball"><path class="s" d="${BALL}"/>
    <g data-part="roll"><path class="s lt" d="${PENT}"/><path d="${SEAMS}"/></g></g>`,
  parts: { ball: null, roll: "ball" },
  motion: [
    { verb: "slide", sfx: "boing", part: "ball", by: [0, -7], hold: 60, material: "none" },
    { verb: "spin", part: "roll", pivot: [X, Y], turns: 1, duration: 700, sound: "none" },
  ],
  pen: { 0: [63.8, 7.4] },
};
