import { solid, gloss } from "./kit.js";
const C = { base: "#8B6CFF", shade: "#6447E0", light: "#ECE6FF", dot: "#FFC83D", dotShade: "#DB9E0F" };
// Same board as bar-chart.
const BOARD = "M10 7 H38 A4 4 0 0 1 42 11 V37 A4 4 0 0 1 38 41 H10 A4 4 0 0 1 6 37 V11 A4 4 0 0 1 10 7 Z";
// The line runs through these points; it is drawn as the outline of a 4.4 thick stroke.
const P = [[12, 30.5], [19, 21.5], [26.5, 27], [35, 15]];
const LINE = "M10.26 29.15 L17.26 20.15 A2.2 2.2 0 0 1 20.3 19.73 L26 23.9 L33.2 13.73 A2.2 2.2 0 0 1 36.8 16.27 L28.3 28.27 A2.2 2.2 0 0 1 25.2 28.77 L19.42 24.54 L13.74 31.85 A2.2 2.2 0 0 1 10.26 29.15 Z";
const DOT = `cx="${P[3][0]}" cy="${P[3][1]}" r="4"`;
// Three nested groups, one per stretch of the line: together they walk the marker along it.
const walk = (marker) => `<g data-part="leg1"><g data-part="leg2"><g data-part="leg3">${marker}</g></g></g>`;
const leg = (i) => [+(P[i - 1][0] - P[i][0]).toFixed(2), +(P[i - 1][1] - P[i][1]).toFixed(2)];
export default {
  name: "line-chart", label: "Line chart", group: "Charts", story: "Marker runs back, then rides the line up", color: C.base, accent: C.dot,
  body: "ui", size: 0.9,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(BOARD, C)}${gloss(11, 9.2, 8)}
  <path d="${LINE}" fill="${C.light}"/>
  ${walk(`<circle class="sh" cx="${P[3][0]}" cy="${P[3][1] + 1}" r="4" fill="${C.dotShade}"/><circle ${DOT} fill="${C.dot}"/>`)}
</svg>`,
  glyph: `
  <path d="${BOARD}"/><path class="ko" d="${LINE}"/>
  ${walk(`<circle class="ko" cx="${P[3][0]}" cy="${P[3][1]}" r="5.2"/><circle cx="${P[3][0]}" cy="${P[3][1]}" r="2.6"/>`)}`,
  line: `
  <path class="s" d="${BOARD}"/><path class="s lt" d="${LINE}"/>
  ${walk(`<circle class="s ac" ${DOT}/>`)}`,
  parts: { leg1: null, leg2: "leg1", leg3: "leg2" },
  motion: [
    { verb: "slide", part: "leg3", by: leg(3), hold: 760, material: "none", sfx: "write", sfxAt: 860 },
    { verb: "slide", part: "leg2", by: leg(2), hold: 330, delay: 220, material: "none" },
    { verb: "slide", part: "leg1", by: leg(1), hold: 20, delay: 420, material: "whoosh", sfx: "none" },
  ],
  pen: { 0: [47, 7.4], 1: "M11.45 31.21 L19 21.5 L26.5 27 L35.52 14.26" },
};
