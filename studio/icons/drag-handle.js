import { solid } from "./kit.js";
const C = { base: "#8B5CF6", shade: "#6A3BD6", light: "#EDE4FF" };
const f = (n) => +n.toFixed(2);
const disc = (cx, cy, r) => `M${f(cx - r)} ${cy} A${r} ${r} 0 1 0 ${f(cx + r)} ${cy} A${r} ${r} 0 1 0 ${f(cx - r)} ${cy} Z`;
// Six grip dots, two by three.
const ROWS = [["top", 9.8], ["middle", 24], ["bottom", 38.2]].map(([n, y]) => [n, disc(16, y, 5.6) + " " + disc(32, y, 5.6)]);
export default {
  name: "drag-handle", label: "Drag handle", group: "Cursors & actions", story: "Grip dots roll up, row by row", color: C.base, body: "ui", size: 0.4,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${ROWS.map(([n, d]) => `<g data-part="${n}">${solid(d, C, 1.4)}</g>`).join("")}
</svg>`,
  glyph: `
  ${ROWS.map(([n, d]) => `<g data-part="${n}"><path d="${d}"/></g>`).join("")}`,
  line: `
  ${ROWS.map(([n, d]) => `<g data-part="${n}"><path class="s" d="${d}"/></g>`).join("")}`,
  parts: { top: null, middle: null, bottom: null },
  motion: [
    { verb: "slide", part: "top", by: [0, -2.6], hold: 120, material: "switch", delay: 0, sfx: "dots" },
    { verb: "slide", part: "middle", by: [0, -2.6], hold: 120, material: "switch", delay: 90, sfx: "none" },
    { verb: "slide", part: "bottom", by: [0, -2.6], hold: 120, material: "switch", delay: 180, sfx: "none" },
  ],
  pen: {},
};
