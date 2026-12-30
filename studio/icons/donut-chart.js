import { solid } from "./kit.js";
const C = { base: "#FF7D5C", shade: "#D9573A", slice: "#FFD23F", sliceShade: "#DBA80F" };
// A thick ring; one quarter of it is a loose slice in a second color.
const R = 19.5, r = 8.5, X = 24, Y = 24;
const RING = `M${X} ${Y - R} A${R} ${R} 0 1 0 ${X + R} ${Y} H${X + r} A${r} ${r} 0 1 1 ${X} ${Y - r} Z`;
const SLICE = `M${X} ${Y - R} A${R} ${R} 0 0 1 ${X + R} ${Y} H${X + r} A${r} ${r} 0 0 0 ${X} ${Y - r} Z`;
export default {
  name: "donut-chart", label: "Donut chart", group: "Charts", story: "A slice runs round the ring", color: C.base, accent: C.slice,
  body: "plastic", size: 0.6,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(RING, C, 1.8)}
  <path class="dt" d="M10.2 37.8 L18 30" fill="none" stroke="${C.shade}" stroke-width="1.8"/>
  <g data-part="slice">${solid(SLICE, { base: C.slice, shade: C.sliceShade }, 1.8)}</g>
</svg>`,
  glyph: `
  <path d="${RING}"/>
  <g data-part="slice"><path class="gap" d="${SLICE}"/><path d="${SLICE}"/></g>`,
  line: `
  <path class="s" d="${RING}"/>
  <g data-part="slice"><path class="s ac" d="${SLICE}"/></g>`,
  parts: { slice: null },
  glass: { back: ["slice"] },
  motion: [{ verb: "spin", part: "slice", pivot: [X, Y], turns: 1, duration: 850, sound: "whirr", sfx: "loop" }],
  pen: { 0: [77.6, 7.4] },
};
