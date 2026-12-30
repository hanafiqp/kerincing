import { solid } from "./kit.js";
const C = { base: "#A970FF", shade: "#8048E0", light: "#EFE3FF" };
const disc = (cx, cy, r) => `M${cx - r} ${cy} A${r} ${r} 0 1 0 ${cx + r} ${cy} A${r} ${r} 0 1 0 ${cx - r} ${cy} Z`;
// Three fat dots in a row.
const DOTS = [["dot1", 9.5], ["dot2", 24], ["dot3", 38.5]].map(([n, x]) => [n, disc(x, 24, 5.5), x]);
export default {
  name: "more-dots", label: "More", group: "Arrows & navigation", story: "Dots pop one by one", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${DOTS.map(([n, d, x]) => `<g data-part="${n}">${solid(d, C, 1.4)}<circle class="hl" cx="${x - 2}" cy="22" r="1.2" fill="#fff" opacity=".5"/></g>`).join("")}
</svg>`,
  glyph: `
  ${DOTS.map(([n, d]) => `<g data-part="${n}"><path d="${d}"/></g>`).join("")}`,
  line: `
  ${DOTS.map(([n, d]) => `<g data-part="${n}"><path class="s" d="${d}"/></g>`).join("")}`,
  parts: { dot1: null, dot2: null, dot3: null },
  motion: DOTS.map(([n], i) => ({ verb: "pop", part: n, scale: 1.3, tone: "none", sfx: i ? "none" : "dots", delay: i * 120 })),
  pen: {},
};
