const C = { base: "#14B8A6", shade: "#0C8C7E", light: "#CCF5EF" };
// Four fat lines of text, all starting at the same left edge.
const ROWS = [[4.5, 37], [15, 25], [25.5, 32], [36, 19]];
const bar = ([y, w]) => `M9.5 ${y} H${6 + w - 3.5} A3.5 3.5 0 0 1 ${6 + w - 3.5} ${y + 7} H9.5 A3.5 3.5 0 0 1 9.5 ${y} Z`;
const D = ROWS.map(bar);
const parts = (fn) => D.map((d, i) => `<g data-part="row${i + 1}">${fn(d)}</g>`).join("\n  ");
export default {
  name: "align-left", label: "Align left", group: "Editing & text", story: "Lines drift right, snap back to the left edge", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${parts((d) => `<path class="sh" d="${d}" fill="${C.shade}" transform="translate(0 1.4)"/><path d="${d}" fill="${C.base}"/>`)}
</svg>`,
  glyph: `
  ${parts((d) => `<path d="${d}"/>`)}`,
  line: `
  ${parts((d) => `<path class="s" d="${d}"/>`)}`,
  parts: { row1: null, row2: null, row3: null, row4: null },
  motion: [
    { verb: "slide", sfx: "typing", part: "row1", by: [3, 0], hold: 120, material: "none" },
    { verb: "slide", part: "row2", by: [9, 0], hold: 120, material: "none", delay: 50 },
    { verb: "slide", part: "row3", by: [5, 0], hold: 120, material: "none", delay: 100 },
    { verb: "slide", part: "row4", by: [11, 0], hold: 120, material: "switch", delay: 150 },
  ],
};
