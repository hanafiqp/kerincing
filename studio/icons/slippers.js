import { solid, gloss } from "./kit.js";
const C = { base: "#43C59E", shade: "#2A9877", light: "#FFF6E5", lightShade: "#EADFC8" };
// A pair of spa slippers from above: round toe, narrower heel, a soft band over the toes.
const SOLE = "M15 6 C20.5 6 22 10.5 22 16 C22 23 20.5 27 20.5 33 C20.5 38.5 18.5 42 15 42 C11.5 42 9.5 38.5 9.5 33 C9.5 27 8 23 8 16 C8 10.5 9.5 6 15 6 Z";
const BAND = "M9.5 12 H20.5 A3.5 3.5 0 0 1 24 15.5 V18 A3.5 3.5 0 0 1 20.5 21.5 H9.5 A3.5 3.5 0 0 1 6 18 V15.5 A3.5 3.5 0 0 1 9.5 12 Z";
const L = `transform="rotate(-5 15 24)"`, R = `transform="translate(18 0) rotate(5 15 24)"`;
const slipper = (layer) => layer === "svg"
  ? `${solid(SOLE, C, 1.4)}<path class="dt" d="M15 25 V38" fill="none" stroke="${C.shade}" stroke-width="1" stroke-dasharray="1.6 1.8" opacity=".6"/>
    <path class="sh" d="${BAND}" fill="${C.lightShade}" transform="translate(0 1.2)"/><path d="${BAND}" fill="${C.light}"/>${gloss(11, 8.2, 5)}`
  : layer === "glyph"
    ? `<path d="${SOLE}"/><path class="gap" d="${BAND}"/><path d="${BAND}"/><rect class="ko dt" x="10" y="16" width="10" height="1.6" rx=".8"/>`
    : `<path class="s" d="${SOLE}"/><path class="s lt" d="${BAND}"/><path class="dt" d="M15 27 V36"/>`;
export default {
  name: "slippers", label: "Slippers", group: "Spa & wellness", story: "Slippers shuffle: step, step", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="left"><g ${L}>${slipper("svg")}</g></g>
  <g data-part="right"><g ${R}>${slipper("svg")}</g></g>
</svg>`,
  glyph: `
  <g data-part="left"><g ${L}>${slipper("glyph")}</g></g>
  <g data-part="right"><g ${R}>${slipper("glyph")}</g></g>`,
  line: `
  <g data-part="left"><g ${L}>${slipper("line")}</g></g>
  <g data-part="right"><g ${R}>${slipper("line")}</g></g>`,
  parts: { left: null, right: null },
  motion: [
    { verb: "slide", part: "left", by: [0, -4], hold: 120, material: "drawer" },
    { verb: "slide", part: "right", by: [0, -4], hold: 120, material: "drawer", delay: 380 },
  ],
  pen: { 0: [26, 6.3], 3: [27.2, 6.3] },
};
