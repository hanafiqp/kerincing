const C = { base: "#FF9F1C", shade: "#D97C06", light: "#FFEFD2" };
// Same page as the align icons. Three rows (not four), so the markers stay readable at 24px.
const PAGE = "M10 4 H38 A4 4 0 0 1 42 8 V40 A4 4 0 0 1 38 44 H10 A4 4 0 0 1 6 40 V8 A4 4 0 0 1 10 4 Z";
// [top, width] of each line of text
const ROWS = [[10.25, 15.5], [21.25, 11.5], [32.25, 15.5]];
const bar = ([y, w]) => `M24.25 ${y} H${21.5 + w - 2.75} A2.75 2.75 0 0 1 ${21.5 + w - 2.75} ${y + 5.5} H24.25 A2.75 2.75 0 0 1 24.25 ${y} Z`;
// A tick for each row: a pen line (line layer) and the outline of the same line, 2.8 thick.
const PEN = ROWS.map(([y]) => `M11.6 ${y + 2.95} L13.9 ${y + 5.15} L17.6 ${y + 0.55}`);
const FAT = "M12.57 1.94 L13.77 3.08 L16.51 -.33 A1.4 1.4 0 0 1 18.69 1.43 L14.99 6.03 A1.4 1.4 0 0 1 12.93 6.16 L10.63 3.96 A1.4 1.4 0 0 1 12.57 1.94 Z";
const each = (fn) => ROWS.map((r, i) => fn(bar(r), i, i + 1)).join("\n  ");
const tick = (i, attrs) => `<g data-part="tick${i + 1}"><path ${attrs} d="${FAT}" transform="translate(0 ${ROWS[i][0]})"/></g>`;
export default {
  name: "list-check", label: "Checklist", group: "Text format", story: "Three ticks land, top to bottom", color: C.base,
  body: "ui", size: 0.8,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <path class="sh" d="${PAGE}" fill="${C.shade}" transform="translate(0 2)"/><path d="${PAGE}" fill="${C.base}"/>
  <rect class="hl" x="9" y="6" width="10" height="1.4" rx=".7" fill="#fff" opacity=".35"/>
  ${each((d, i, n) => `<path data-part="row${n}" d="${d}" fill="${C.light}"/>${tick(i, `fill="#fff"`)}`)}
</svg>`,
  glyph: `
  <path d="${PAGE}"/>
  ${each((d, i, n) => `<path data-part="row${n}" class="ko" d="${d}"/>${tick(i, `class="ko"`)}`)}`,
  line: `
  <path class="s" d="${PAGE}"/>
  ${each((d, i, n) => `<path data-part="row${n}" class="s lt" d="${d}"/><g data-part="tick${n}"><path d="${PEN[i]}"/></g>`)}`,
  parts: { row1: null, row2: null, row3: null, tick1: null, tick2: null, tick3: null },
  motion: [1, 2, 3].flatMap((n) => [
    { verb: "pop", part: `tick${n}`, scale: 1.5, delay: (n - 1) * 200, tone: "none", sfx: n === 3 ? "success" : "step" },
    { verb: "press", part: `row${n}`, depth: 1, delay: (n - 1) * 200 + 40, sfx: "none" },
  ]),
  pen: { 0: [35.6, 7.4], 1: "M35.7 13 L22.8 13", 3: "M31.7 24 L22.8 24", 5: "M35.7 35 L22.8 35" },
};
