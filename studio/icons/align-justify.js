const C = { base: "#14B8A6", shade: "#0C8C7E", light: "#CCF5EF" };
// Same page and line places as align-left. Every line fills the full width.
const PAGE = "M10 4 H38 A4 4 0 0 1 42 8 V40 A4 4 0 0 1 38 44 H10 A4 4 0 0 1 6 40 V8 A4 4 0 0 1 10 4 Z";
// [top, width, how short it gets: the widths of align-left]
const ROWS = [[9, 26, 0.92], [17.5, 26, 0.65], [26, 26, 0.85], [34.5, 26, 0.46]];
const bar = ([y, w]) => { const x = 11; return `M${x + 2.75} ${y} H${x + w - 2.75} A2.75 2.75 0 0 1 ${x + w - 2.75} ${y + 5.5} H${x + 2.75} A2.75 2.75 0 0 1 ${x + 2.75} ${y} Z`; };
const rows = (attrs) => ROWS.map((r, i) => `<g data-part="row${i + 1}"><path ${attrs} d="${bar(r)}"/></g>`).join("\n  ");
export default {
  name: "align-justify", label: "Justify", group: "Text format", story: "Short lines stretch to both edges", color: C.base,
  body: "ui", size: 1.4,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <path class="sh" d="${PAGE}" fill="${C.shade}" transform="translate(0 2)"/><path d="${PAGE}" fill="${C.base}"/>
  <rect class="hl" x="9" y="6.2" width="10" height="1.4" rx=".7" fill="#fff" opacity=".35"/>
  ${rows(`fill="${C.light}"`)}
</svg>`,
  glyph: `
  <path d="${PAGE}"/>
  ${rows(`class="ko"`)}`,
  line: `
  <path class="s" d="${PAGE}"/>
  ${rows(`class="s lt"`)}`,
  parts: { row1: null, row2: null, row3: null, row4: null },
  // The lines shrink to their align-left widths, then stretch out to the right edge again.
  motion: ROWS.map(([y, , k], i) => ({
    verb: "open", part: `row${i + 1}`, hinge: [11, y + 2.75], mode: "fold", axis: "x", fold: k, hold: 140, delay: i * 50,
    sfx: i ? "none" : "typing",
  })),
  pen: { 0: [35.6, 7.4], 1: "M35.7 11.75 L12.3 11.75", 2: "M35.7 20.25 L12.3 20.25", 3: "M35.7 28.75 L12.3 28.75", 4: "M35.7 37.25 L12.3 37.25" },
};
