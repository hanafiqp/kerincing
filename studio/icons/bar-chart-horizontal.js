import { solid, gloss } from "./kit.js";
const C = { base: "#F25C9C", shade: "#C93A78", light: "#FFE0EE" };
// Same board as bar-chart, its three bars lying down; they all start at the left.
const BOARD = "M10 7 H38 A4 4 0 0 1 42 11 V37 A4 4 0 0 1 38 41 H10 A4 4 0 0 1 6 37 V11 A4 4 0 0 1 10 7 Z";
const BARS = [["bar1", 11.5, 17], ["bar2", 20.5, 26], ["bar3", 29.5, 11]];
const bars = (attrs) => BARS.map(([n, y, w]) => `<rect data-part="${n}" ${attrs} x="11" y="${y}" width="${w}" height="7" rx="1.8"/>`).join("");
export default {
  name: "bar-chart-horizontal", label: "Horizontal bar chart", group: "Charts", story: "Three bars shoot out from the left", color: C.base,
  body: "wood", size: 0.7,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(BOARD, C)}${gloss(11, 8.8, 8)}
  ${bars(`fill="${C.light}"`)}
</svg>`,
  glyph: `
  <path d="${BOARD}"/>${bars(`class="ko"`)}`,
  line: `
  <path class="s" d="${BOARD}"/>${bars(`class="s lt"`)}`,
  parts: { bar1: null, bar2: null, bar3: null },
  motion: BARS.map(([n, y], i) => ({ verb: "open", part: n, hinge: [11, y + 3.5], mode: "fold", axis: "x", fold: 0.3, hold: 60, delay: i * 110, sfx: i ? "none" : "count" })),
  pen: { 0: [35.6, 7.4], 1: "M12.3 15 L26.7 15", 2: "M12.3 24 L35.7 24", 3: "M12.3 33 L20.7 33" },
};
