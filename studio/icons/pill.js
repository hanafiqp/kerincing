import { gloss } from "./kit.js";
const C = { base: "#FF6B6B", shade: "#D94848", light: "#FFE0E0", cap: "#FFD166", capShade: "#E0A92E", grain: "#FFF4D6" };
// A capsule lying on a slant. Its two halves pull apart along the capsule and show the grains inside.
const TILT = "rotate(-35 24 24)";
const LEFT = "M11.5 17.5 H24.5 V30.5 H11.5 A6.5 6.5 0 0 1 11.5 17.5 Z";
const RIGHT = "M23.5 17.5 H36.5 A6.5 6.5 0 0 1 36.5 30.5 H23.5 Z";
const grains = (cls, attrs = "") => [[22, 21.5], [25.5, 24], [22.5, 27]].map(([x, y]) => `<circle class="${cls}" cx="${x}" cy="${y}" r="1.4"${attrs}/>`).join("");
export default {
  name: "pill", label: "Pill", group: "Health", story: "Capsule pulls apart with a pop", color: C.base, accent: C.cap,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g transform="${TILT}">
    ${grains("dt", ` fill="${C.capShade}"`)}
    <g data-part="left"><path class="sh" d="${LEFT}" fill="${C.shade}" transform="translate(0 1.6)"/><path d="${LEFT}" fill="${C.base}"/>${gloss(10, 20, 10)}</g>
    <g data-part="right"><path class="sh" d="${RIGHT}" fill="${C.capShade}" transform="translate(0 1.6)"/><path d="${RIGHT}" fill="${C.cap}"/>${gloss(26, 20, 9)}</g></g>
</svg>`,
  glyph: `
  <g transform="${TILT}">${grains("dt")}
    <g data-part="left"><path d="${LEFT}"/></g>
    <g data-part="right"><path class="gap" d="${RIGHT}"/><path d="${RIGHT}"/></g></g>`,
  line: `
  <g transform="${TILT}">${grains("dot dt")}
    <g data-part="left"><path class="s" d="${LEFT}"/></g>
    <g data-part="right"><path class="s ac" d="${RIGHT}"/></g></g>`,
  parts: { left: null, right: null },
  motion: [
    { verb: "slide", part: "left", by: [-4, 0], hold: 420, material: "none" },
    { verb: "slide", sfx: "pop", part: "right", by: [4, 0], hold: 420, material: "none" },
  ],
  pen: { 3: [0.8, 6.2], 4: [20.6, 6.2] },
};
