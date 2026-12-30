import { solid } from "./kit.js";
const C = { base: "#FFB627", shade: "#DB8C00", light: "#FFEDB8", leaf: "#3DBE6E", leafShade: "#2A9557" };
// An oval fruit with a criss-cross skin and a spiky crown of leaves.
const BODY = "M24 18 C31 18 35.5 24 35.5 31 C35.5 38.5 30.5 44 24 44 C17.5 44 12.5 38.5 12.5 31 C12.5 24 17 18 24 18 Z";
const CROWN = "M24 4 L27.2 12.5 L33 6.5 L31.6 15 L37.5 13 L31.5 20.5 H16.5 L10.5 13 L16.4 15 L15 6.5 L20.8 12.5 Z";
const bar = (x1, y1, x2, y2, w = 1.8) => { const L = Math.hypot(x2 - x1, y2 - y1), r = w / 2, nx = (-(y2 - y1) / L) * r, ny = ((x2 - x1) / L) * r, f = (v) => +v.toFixed(2);
  return `M${f(x1 + nx)} ${f(y1 + ny)} L${f(x2 + nx)} ${f(y2 + ny)} L${f(x2 - nx)} ${f(y2 - ny)} L${f(x1 - nx)} ${f(y1 - ny)} Z`; };
const HATCH_KO = [[15, 27, 27, 39], [21, 22, 33, 34], [33, 27, 21, 39], [27, 22, 15, 34]].map((l) => bar(...l)).join(" ");
const HATCH = "M15 27 L27 39 M21 22 L33 34 M33 27 L21 39 M27 22 L15 34";
export default {
  name: "pineapple", label: "Pineapple", group: "Fruits & vegetables", story: "Pineapple sways, its crown flutters", color: C.base, accent: "#6cc24a",
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="fruit">
    <g data-part="crown"><path d="${CROWN}" fill="${C.leaf}" stroke="${C.leaf}" stroke-width="1.6" stroke-linejoin="round"/>
      <path class="dt" d="M24 8 V18" fill="none" stroke="${C.leafShade}" stroke-width="1.4" stroke-linecap="round"/></g>
    ${solid(BODY, C, 1.6)}
    <path d="${HATCH}" fill="none" stroke="${C.shade}" stroke-width="1.6" stroke-linecap="round"/>
    <path class="hl" d="M15.5 33 C15 28 16.5 24.5 19 22.5" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width="2" stroke-linecap="round"/></g>
</svg>`,
  glyph: `
  <g data-part="fruit">
    <g data-part="crown"><path d="${CROWN}"/></g>
    <path class="gap" d="${BODY}"/><path d="${BODY}"/>
    <path class="ko dt" d="${HATCH_KO}"/></g>`,
  line: `
  <g data-part="fruit">
    <g data-part="crown"><path class="s ac" d="${CROWN}"/></g>
    <path class="s" d="${BODY}"/><path d="M15 27 L27 39 M21 22 L33 34 M33 27 L21 39 M27 22 L15 34"/></g>`,
  parts: { fruit: null, crown: "fruit" },
  motion: [{ verb: "ring", sfx: "rustle", part: "fruit", pivot: [24, 44], amp: 6, cycles: 3, tone: "none", lag: { part: "crown", pivot: [24, 20], amp: 13 } }],
  pen: { 1: [28.4, 6.2] },
};
