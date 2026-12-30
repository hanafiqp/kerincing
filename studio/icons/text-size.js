import { solid } from "./kit.js";
const C = { base: "#4F7BFF", shade: "#345BD6", small: "#FFC83D", smallShade: "#DB9E0F", light: "#E3EBFF" };
const f = (n) => +n.toFixed(2);
const round = (pts, r) => pts.map((p, i) => { // polygon with every corner rounded
  const a = pts[(i + pts.length - 1) % pts.length], b = pts[(i + 1) % pts.length];
  const la = Math.hypot(a[0] - p[0], a[1] - p[1]), lb = Math.hypot(b[0] - p[0], b[1] - p[1]), k = Math.min(r, la / 2, lb / 2);
  return `${i ? "L" : "M"}${f(p[0] + ((a[0] - p[0]) * k) / la)} ${f(p[1] + ((a[1] - p[1]) * k) / la)} Q${f(p[0])} ${f(p[1])} ${f(p[0] + ((b[0] - p[0]) * k) / lb)} ${f(p[1] + ((b[1] - p[1]) * k) / lb)}`;
}).join(" ") + " Z";
// A fat capital A: middle x, top, foot, half width, half width of the tip, thickness of a leg, crossbar from..to.
const letterA = (x, top, foot, w, tip, leg, bar0, bar1, r) => {
  const k = (w - tip) / (foot - top), inner = (y) => w - leg - (foot - y) * k;
  const apex = foot - (w - leg) / k;
  return {
    body: round([[x - tip, top], [x + tip, top], [x + w, foot], [x + w - leg, foot], [x + inner(bar1), bar1], [x - inner(bar1), bar1], [x - w + leg, foot], [x - w, foot]], r),
    hole: round([[x, apex], [x + inner(bar0), bar0], [x - inner(bar0), bar0]], r * 0.35),
  };
};
const BIG = letterA(16.2, 5, 42, 13.2, 3.8, 6.9, 27.5, 34, 2);
const SMALL = letterA(38.7, 23, 42, 6.8, 2.6, 4.6, 33.6, 37.4, 1.4);
export default {
  name: "text-size", label: "Text size", group: "Text format", story: "Small A grows while big A shrinks", color: C.base, accent: C.small,
  body: "rubber", size: 0.6,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="big">${solid(BIG.body, C)}<path d="${BIG.hole}" fill="${C.light}"/></g>
  <g data-part="small">${solid(SMALL.body, { base: C.small, shade: C.smallShade }, 1.4)}</g>
</svg>`,
  glyph: `
  <g data-part="big"><path d="${BIG.body}"/><path class="ko" d="${BIG.hole}"/></g>
  <g data-part="small"><path d="${SMALL.body}"/></g>`,
  line: `
  <g data-part="big"><path class="s" d="${BIG.body}"/><path class="s lt" d="${BIG.hole}"/></g>
  <g data-part="small"><path class="s ac" d="${SMALL.body}"/></g>`,
  parts: { big: null, small: null },
  // Both stand on the same baseline while they trade sizes.
  motion: [
    { verb: "slide", part: "big", by: [-2, 0], grow: 0.68, hold: 300, material: "none" },
    { verb: "slide", part: "small", by: [-4, 0], grow: 1.6, hold: 300, material: "none", sfx: "grow" },
  ],
  pen: { 0: [16.4, 7.4] },
};
