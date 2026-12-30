import { solid, gloss } from "./kit.js";
const C = { base: "#FF8A3D", shade: "#E0661A", light: "#FFE3CC", lettuce: "#3CCB6C", lettuceShade: "#24A453" };
const pill = (x, y, w, h) => { const r = h / 2; return `M${x + r} ${y} H${x + w - r} A${r} ${r} 0 0 1 ${x + w - r} ${y + h} H${x + r} A${r} ${r} 0 0 1 ${x + r} ${y} Z`; };
// Three fat menu bars; the middle one is green, a wink at the burger.
const BARS = [["top", 8], ["mid", 20.2], ["bottom", 32.4]].map(([n, y]) => [n, pill(6, y, 36, 7.6), y]);
export default {
  name: "menu-burger", label: "Menu", group: "Arrows & navigation", story: "Bars slide out one after another", color: C.base, accent: C.lettuce,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${BARS.map(([n, d, y]) => `<g data-part="${n}">${solid(d, n === "mid" ? { base: C.lettuce, shade: C.lettuceShade } : C, 1.4)}${gloss(10, y + 1.6, 8)}</g>`).join("")}
</svg>`,
  glyph: `
  ${BARS.map(([n, d]) => `<g data-part="${n}"><path d="${d}"/></g>`).join("")}`,
  line: `
  ${BARS.map(([n, d]) => `<g data-part="${n}"><path class="${n === "mid" ? "s ac" : "s"}" d="${d}"/></g>`).join("")}`,
  parts: { top: null, mid: null, bottom: null },
  motion: BARS.map(([n], i) => ({ verb: "slide", part: n, by: [3, 0], hold: 220, material: "none", delay: i * 80, ...(i ? {} : { sfx: "rows" }) })),
  pen: { 0: "M40.7 11.8 L7.3 11.8", 1: "M40.7 24 L7.3 24", 2: "M40.7 36.2 L7.3 36.2" },
};
