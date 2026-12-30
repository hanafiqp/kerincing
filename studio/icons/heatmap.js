const C = { base: "#FF9A3D", shade: "#D9731A", light: "#FFE9C9", hot: "#F0386B" };
// Nine cells in one square: H hot, W warm, C cool.
const HEAT = ["CWH", "WHW", "CWC"];
const N = 5, S = 38 / 3, r2 = (n) => +n.toFixed(2);
const BOARD = "M9 5 H39 A4 4 0 0 1 43 9 V39 A4 4 0 0 1 39 43 H9 A4 4 0 0 1 5 39 V9 A4 4 0 0 1 9 5 Z";
// One cell, shrunk by `g` on every side; cells in a corner of the board keep its round corner.
const cell = (col, row, g = 0) => {
  const x = N + col * S + g, y = N + row * S + g, X = N + (col + 1) * S - g, Y = N + (row + 1) * S - g;
  const r = (c, w) => Math.max(0.6, (col === c && row === w ? 4 : 1.6) - g);
  const [a, b, c, d] = [r(0, 0), r(2, 0), r(2, 2), r(0, 2)];
  return `M${r2(x + a)} ${r2(y)} H${r2(X - b)} A${b} ${b} 0 0 1 ${r2(X)} ${r2(y + b)} V${r2(Y - c)} A${c} ${c} 0 0 1 ${r2(X - c)} ${r2(Y)} H${r2(x + d)} A${d} ${d} 0 0 1 ${r2(x)} ${r2(Y - d)} V${r2(y + a)} A${a} ${a} 0 0 1 ${r2(x + a)} ${r2(y)} Z`;
};
const cells = (kind, fn) => HEAT.flatMap((line, row) => [...line].map((k, col) => (kind.includes(k) ? fn(col, row, k) : ""))).join("");
// These warm cells turn hot one after the other, spreading out from the middle.
const SPREAD = [["to1", 1, 0], ["to2", 2, 1], ["to3", 0, 1]];
const spread = (g, attrs) => SPREAD.map(([n, c, r]) => `<path data-part="${n}" ${attrs} d="${cell(c, r, g)}" opacity="0"/>`).join("");
const GRID = "M17.67 5 V43 M30.33 5 V43 M5 17.67 H43 M5 30.33 H43";
export default {
  name: "heatmap", label: "Heatmap", group: "Charts", story: "Heat spreads from cell to cell", color: C.base, glowColor: C.hot,
  body: "ui", size: 1.2,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <path class="sh" d="${BOARD}" fill="${C.shade}" transform="translate(0 2)"/><path d="${BOARD}" fill="${C.shade}"/>
  <g data-part="cells">${cells("CW", (c, r, k) => `<path d="${cell(c, r, 0.8)}" fill="${k === "C" ? C.light : C.base}"/>`)}</g>
  <g data-part="hot">${cells("H", (c, r) => `<path d="${cell(c, r, 0.8)}" fill="${C.hot}"/>`)}</g>
  ${spread(0.8, `fill="${C.hot}"`)}
</svg>`,
  // One color: the hotter the cell, the smaller the hole in it.
  glyph: `
  <g data-part="cells">${cells("CW", (c, r, k) => `<path fill-rule="evenodd" d="${cell(c, r, 1.1)} ${cell(c, r, k === "C" ? 3 : 4.6)}"/>`)}</g>
  <g data-part="hot">${cells("H", (c, r) => `<path class="t2" d="${cell(c, r, 1.1)}"/>`)}</g>
  ${spread(1.1, `class="t2"`)}`,
  line: `
  <g data-part="cells"><path class="s" d="${BOARD}"/>${cells("C", (c, r) => `<path class="s lt" d="${cell(c, r)}"/>`)}</g>
  <g data-part="hot">${cells("H", (c, r) => `<path class="lit" d="${cell(c, r, 0.6)}"/>`)}</g>
  ${spread(0.6, `class="lit"`)}
  <path d="${GRID}"/>`,
  parts: { cells: null, hot: null, to1: null, to2: null, to3: null },
  glass: { front: ["cells"], back: ["hot"] },
  motion: [{ verb: "light", sequence: ["to1", "to2", "to3"], fill: true, hold: 320, tone: "beep", sfx: "dots" }],
  pen: {},
};
