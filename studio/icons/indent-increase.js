const C = { base: "#3FA2FF", shade: "#1F78D1", light: "#DDEFFF", arrow: "#FFC83D" };
// Same page and line places as the align icons; the two middle lines make room for an arrow that points right.
const PAGE = "M10 4 H38 A4 4 0 0 1 42 8 V40 A4 4 0 0 1 38 44 H10 A4 4 0 0 1 6 40 V8 A4 4 0 0 1 10 4 Z";
const line = (x, y) => `M${x + 2.75} ${y} H34.25 A2.75 2.75 0 0 1 34.25 ${y + 5.5} H${x + 2.75} A2.75 2.75 0 0 1 ${x + 2.75} ${y} Z`;
const FULL = line(11, 9) + " " + line(11, 34.5), INNER = [line(24, 17.5), line(24, 26)];
const ARROW = "M12.2 18.4 L19.4 23.2 A1.6 1.6 0 0 1 19.4 25.8 L12.2 30.6 A1.4 1.4 0 0 1 10 29.4 V19.6 A1.4 1.4 0 0 1 12.2 18.4 Z";
const inner = (attrs) => INNER.map((d, i) => `<path data-part="row${i + 2}" ${attrs} d="${d}"/>`).join("");
export default {
  name: "indent-increase", label: "Increase indent", group: "Text format", story: "Arrow pushes the lines in", color: C.base, accent: C.arrow,
  body: "ui", size: 0.7,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <path class="sh" d="${PAGE}" fill="${C.shade}" transform="translate(0 2)"/><path d="${PAGE}" fill="${C.base}"/>
  <rect class="hl" x="9" y="6.2" width="10" height="1.4" rx=".7" fill="#fff" opacity=".35"/>
  <path d="${FULL}" fill="${C.light}"/>${inner(`fill="${C.light}"`)}
  <path data-part="arrow" d="${ARROW}" fill="${C.arrow}"/>
</svg>`,
  glyph: `
  <path d="${PAGE}"/><path class="ko" d="${FULL}"/>${inner(`class="ko"`)}
  <path data-part="arrow" class="ko" d="${ARROW}"/>`,
  line: `
  <path class="s" d="${PAGE}"/><path class="s lt" d="${FULL}"/>${inner(`class="s lt"`)}
  <path data-part="arrow" class="s ac" d="${ARROW}"/>`,
  parts: { row2: null, row3: null, arrow: null },
  // Arrow and lines wind up the other way, then spring right together; the lines follow a touch later.
  motion: [
    { verb: "slide", part: "arrow", by: [-3, 0], hold: 90, material: "switch", sfx: "glide" },
    { verb: "slide", part: "row2", by: [-2.5, 0], hold: 120, material: "none", delay: 40 },
    { verb: "slide", part: "row3", by: [-2.5, 0], hold: 120, material: "none", delay: 90, sfx: "none" },
  ],
  pen: { 0: [35.6, 7.4], 1: "M35.7 11.75 L12.3 11.75 M35.7 37.25 L12.3 37.25", 2: "M35.7 20.25 L25.3 20.25", 3: "M35.7 28.75 L25.3 28.75" },
};
