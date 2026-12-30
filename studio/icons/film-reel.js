import { solid, gloss } from "./kit.js";
const C = { base: "#6B7CFF", shade: "#4A59D9", light: "#E2E6FF", film: "#FFB020", filmShade: "#D98E00" };
const disc = (cx, cy, r) => `M${cx - r} ${cy} A${r} ${r} 0 1 0 ${cx + r} ${cy} A${r} ${r} 0 1 0 ${cx - r} ${cy} Z`;
const f = (n) => +n.toFixed(2);
// A projector reel with three big round windows; the film runs off its bottom edge to the right.
const CX = 22, CY = 21, R = 17;
const REEL = disc(CX, CY, R);
const HOLES = [0, 1, 2].map((i) => {
  const a = (-90 + i * 120) * (Math.PI / 180);
  return [f(CX + 9.5 * Math.cos(a)), f(CY + 9.5 * Math.sin(a))];
});
const HOLE_R = 4.5;
const FILM = "M20 31.5 H42 A2 2 0 0 1 44 33.5 V35.5 A2 2 0 0 1 42 37.5 H20 Z";
export default {
  name: "film-reel", label: "Film reel", group: "Media controls", story: "Reel spins and the film pulls out", color: C.base,
  accent: C.film,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="film">${solid(FILM, { base: C.film, shade: C.filmShade }, 1.2)}
    ${[27, 32, 37].map((x) => `<rect class="dt" x="${x}" y="33.3" width="2.4" height="2.4" rx=".6" fill="#FFF0C2"/>`).join("")}</g>
  <g data-part="reel">${solid(REEL, C, 1.6)}
    ${HOLES.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="${HOLE_R}" fill="${C.light}"/>`).join("")}
    <circle class="dt" cx="${CX}" cy="${CY}" r="2.2" fill="${C.shade}"/></g>
</svg>`,
  glyph: `
  <g data-part="film"><path d="${FILM}"/></g>
  <g data-part="reel"><path class="gap" d="${REEL}"/><path d="${REEL}"/>
    ${HOLES.map(([x, y]) => `<circle class="ko" cx="${x}" cy="${y}" r="${HOLE_R}"/>`).join("")}
    <circle class="ko dt" cx="${CX}" cy="${CY}" r="1.8"/></g>`,
  line: `
  <g data-part="film"><path class="s ac" d="${FILM}"/></g>
  <g data-part="reel"><path class="s" d="${REEL}"/>
    ${HOLES.map(([x, y]) => `<circle class="s lt" cx="${x}" cy="${y}" r="${HOLE_R}"/>`).join("")}
    <circle class="dot dt" cx="${CX}" cy="${CY}" r="1.5"/></g>`,
  parts: { film: null, reel: null },
  motion: [
    { verb: "spin", part: "reel", pivot: [CX, CY], turns: 1, dir: -1, duration: 900, sound: "whirr" },
    { verb: "slide", part: "film", by: [3, 0], hold: 420, material: "none" },
  ],
  pen: { 0: "M21.3 34.5 L42.7 34.5", 1: [59.6, 7.3] },
};
