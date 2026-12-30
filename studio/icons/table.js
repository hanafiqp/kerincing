import { solid, gloss } from "./kit.js";
const C = { base: "#3B82F6", shade: "#2461C2", light: "#F3F8FF", rule: "#A9C8F7", lit: "#FFD65C" };
// A database table: a colored header row over plain cells. The add-row and add-column icons use the same grid.
const FRAME = "M8 7 H40 A4 4 0 0 1 44 11 V37 A4 4 0 0 1 40 41 H8 A4 4 0 0 1 4 37 V11 A4 4 0 0 1 8 7 Z";
const HEAD = "M8 7 H40 A4 4 0 0 1 44 11 V17 H4 V11 A4 4 0 0 1 8 7 Z";
const GRID = "M17.5 17 V41 M30.5 17 V41 M4 29 H44";
const CELLS = [18.9, 30.3].flatMap((y) => [[7.4, 8.8], [18.8, 10.4], [31.8, 8.8]].map(([x, w]) => `<rect class="ko" x="${x}" y="${y}" width="${w}" height="${y < 20 ? 8.8 : 7.3}" rx="1.4"/>`)).join("");
const row = (y) => `x="6" y="${y}" width="36" height="8.6" rx="1.6"`;
export default {
  name: "table", label: "Table", group: "Databases", story: "Rows light up one after another", color: C.base,
  body: "ui", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(FRAME, { base: C.light, shade: C.shade }, 1.8)}
  <rect data-part="r1" ${row(18.7)} fill="${C.lit}" opacity="0"/><rect data-part="r2" ${row(30.7)} fill="${C.lit}" opacity="0"/>
  <path d="${GRID}" fill="none" stroke="${C.rule}" stroke-width="2"/>
  <path d="${HEAD}" fill="${C.base}"/>${gloss(9, 9, 12)}
</svg>`,
  glyph: `
  <path d="${FRAME}"/>${CELLS}
  <g data-part="r1" opacity="0"><rect x="9.3" y="21.3" width="29.4" height="4" rx="2"/></g><g data-part="r2" opacity="0"><rect x="9.3" y="32" width="29.4" height="4" rx="2"/></g>`,
  line: `
  <path class="s lt" d="${FRAME}"/>
  <rect data-part="r1" class="lit" ${row(18.7)} opacity="0"/><rect data-part="r2" class="lit" ${row(30.7)} opacity="0"/>
  <path d="${GRID}"/><path class="s" d="${HEAD}"/>`,
  parts: { r1: null, r2: null },
  motion: [{ verb: "light", sequence: ["r1", "r2"], fill: true, hold: 420, tone: "beep" }],
  pen: { 0: [66.2, 7.4] },
};
