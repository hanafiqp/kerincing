import { solid, gloss } from "./kit.js";
const C = { base: "#FFB020", shade: "#D98C00", light: "#FFF3D6", blue: "#3FA9F5", blueShade: "#1F85D1", cream: "#FFF3D6", creamShade: "#E3CFA6" };
const rr = (x, y, w, h, r) => `M${x + r} ${y} H${x + w - r} A${r} ${r} 0 0 1 ${x + w} ${y + r} V${y + h - r} A${r} ${r} 0 0 1 ${x + w - r} ${y + h} H${x + r} A${r} ${r} 0 0 1 ${x} ${y + h - r} V${y + r} A${r} ${r} 0 0 1 ${x + r} ${y} Z`;
// Three wooden toy blocks: two on the floor, one stacked on top. Each face carries one shape.
const BL = rr(6, 28, 16, 16, 2.5), BR = rr(26, 28, 16, 16, 2.5), TOP = rr(16, 12, 16, 16, 2.5);
const CIRCLE = "M9.6 36 A4.4 4.4 0 1 0 18.4 36 A4.4 4.4 0 1 0 9.6 36 Z";
const TRI = "M34 31.6 L38.6 39.6 H29.4 Z";
const STAR = "M24 14.8 L25.6 18.4 L29.4 18.7 L26.5 21.2 L27.4 25 L24 23 L20.6 25 L21.5 21.2 L18.6 18.7 L22.4 18.4 Z";
export default {
  name: "building-blocks", label: "Building blocks", group: "Games & toys", story: "Top block boings up, clacks back, wobbles", color: C.base, accent: C.blue,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(BL, C, 1.6)}<path d="${CIRCLE}" fill="${C.light}"/>${gloss(9, 30.4, 6)}
  ${solid(BR, { base: C.blue, shade: C.blueShade }, 1.6)}<path d="${TRI}" fill="${C.light}" stroke="${C.light}" stroke-width="1.2" stroke-linejoin="round"/>
  <g data-part="lift"><g data-part="tilt">${solid(TOP, { base: C.cream, shade: C.creamShade }, 1.6)}
    <path d="${STAR}" fill="${C.base}" stroke="${C.base}" stroke-width="1" stroke-linejoin="round"/></g></g>
</svg>`,
  glyph: `
  <path d="${BL}"/><path class="ko" d="${CIRCLE}"/>
  <path d="${BR}"/><path class="ko" d="${TRI}"/>
  <g data-part="lift"><g data-part="tilt"><path class="gap" d="${TOP}"/><path d="${TOP}"/><path class="ko" d="${STAR}"/></g></g>`,
  line: `
  <path class="s" d="${BL}"/><path class="s lt" d="${CIRCLE}"/>
  <path class="s ac" d="${BR}"/><path class="s lt" d="${TRI}"/>
  <g data-part="lift"><g data-part="tilt"><path class="s lt" d="${TOP}"/><path class="s" d="${STAR}"/></g></g>`,
  parts: { lift: null, tilt: "lift" },
  // Outer group hops (boing), inner group rocks on landing with a woody knock-knock.
  motion: [
    { verb: "slide", part: "lift", by: [0, -9], material: "switch", hold: 280, sfx: "boing" },
    { verb: "ring", part: "tilt", pivot: [24, 28], style: "swing", amp: 6, cycles: 2, tone: "none", sfx: "chop", delay: 500 },
  ],
  pen: { 0: [17.6, 5.6], 2: [16.4, 5.6] },
};
