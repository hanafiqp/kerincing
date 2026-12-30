const C = { base: "#FF9F1C", shade: "#D97C06", light: "#FFEFD2" };
// Same page as the align icons. Three rows (not four), so the markers stay readable at 24px.
const PAGE = "M10 4 H38 A4 4 0 0 1 42 8 V40 A4 4 0 0 1 38 44 H10 A4 4 0 0 1 6 40 V8 A4 4 0 0 1 10 4 Z";
// [top, width] of each line of text
const ROWS = [[10.25, 15.5], [21.25, 11.5], [32.25, 15.5]];
const bar = ([y, w]) => `M24.25 ${y} H${21.5 + w - 2.75} A2.75 2.75 0 0 1 ${21.5 + w - 2.75} ${y + 5.5} H24.25 A2.75 2.75 0 0 1 24.25 ${y} Z`;
const DOT = ([y]) => `cx="14.3" cy="${y + 2.75}" r="3"`;
const each = (fn) => ROWS.map((r, i) => fn(bar(r), DOT(r), i + 1)).join("\n  ");
export default {
  name: "list-bullet", label: "Bullet list", group: "Text format", story: "Bullets pop on, line by line", color: C.base,
  body: "ui", size: 1.1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <path class="sh" d="${PAGE}" fill="${C.shade}" transform="translate(0 2)"/><path d="${PAGE}" fill="${C.base}"/>
  <rect class="hl" x="9" y="6" width="10" height="1.4" rx=".7" fill="#fff" opacity=".35"/>
  ${each((d, dot, n) => `<path data-part="row${n}" d="${d}" fill="${C.light}"/><circle data-part="dot${n}" ${dot} fill="#fff"/>`)}
</svg>`,
  glyph: `
  <path d="${PAGE}"/>
  ${each((d, dot, n) => `<path data-part="row${n}" class="ko" d="${d}"/><circle data-part="dot${n}" class="ko" ${dot}/>`)}`,
  line: `
  <path class="s" d="${PAGE}"/>
  ${each((d, dot, n) => `<path data-part="row${n}" class="s lt" d="${d}"/><circle data-part="dot${n}" class="s lt" ${dot}/>`)}`,
  parts: { row1: null, row2: null, row3: null, dot1: null, dot2: null, dot3: null },
  motion: [1, 2, 3].flatMap((n) => [
    { verb: "pop", part: `dot${n}`, scale: 1.5, delay: (n - 1) * 130, tone: "none", sfx: n === 1 ? "dots" : "none" },
    { verb: "slide", part: `row${n}`, by: [2.5, 0], hold: 20, material: "none", delay: (n - 1) * 130 + 40 },
  ]),
  pen: { 0: [35.6, 7.4], 1: "M35.7 13 L22.8 13", 3: "M31.7 24 L22.8 24", 5: "M35.7 35 L22.8 35" },
};
