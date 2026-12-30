const C = { base: "#14B8A6", shade: "#0C8C7E", light: "#CCF5EF" };
// Same page and line places as align-left. Every line ends at the same right edge.
const PAGE = "M10 4 H38 A4 4 0 0 1 42 8 V40 A4 4 0 0 1 38 44 H10 A4 4 0 0 1 6 40 V8 A4 4 0 0 1 10 4 Z";
// [top, width, how far it drifts left]
const ROWS = [[9, 26, -3], [17.5, 17, -8], [26, 22, -5], [34.5, 12, -10]];
const bar = ([y, w]) => { const x = 37 - w; return `M${x + 2.75} ${y} H${x + w - 2.75} A2.75 2.75 0 0 1 ${x + w - 2.75} ${y + 5.5} H${x + 2.75} A2.75 2.75 0 0 1 ${x + 2.75} ${y} Z`; };
const rows = (attrs) => ROWS.map((r, i) => `<g data-part="row${i + 1}"><path ${attrs} d="${bar(r)}"/></g>`).join("\n  ");
export default {
  name: "align-right", label: "Align right", group: "Text format", story: "Lines drift, snap back right", color: C.base,
  body: "ui", size: 1.1,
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
  motion: ROWS.map(([, , dx], i) => ({
    verb: "slide", part: `row${i + 1}`, by: [dx, 0], hold: 120, ...(i ? { delay: i * 50 } : {}),
    // One typing patter for the drift; the last line lands without a sound.
    ...(i === 0 ? { sfx: "typing", material: "none" } : { material: "none" }),
  })),
  pen: { 0: [35.6, 7.4], 1: "M35.7 11.75 L12.3 11.75", 2: "M35.7 20.25 L21.3 20.25", 3: "M35.7 28.75 L16.3 28.75", 4: "M35.7 37.25 L26.3 37.25" },
};
