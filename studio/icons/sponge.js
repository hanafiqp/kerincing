import { solid, gloss } from "./kit.js";
const C = { base: "#FFCF2E", shade: "#DDA20A", light: "#FFF3C4", scrub: "#4CBF6B", scrubShade: "#2E9A4C", foam: "#EAF6FF", foamShade: "#BFD9EC" };
// Kitchen sponge: soft yellow block under a green scrub pad. It squeezes down and soap bubbles pop above it.
const PAD = "M9 15 H39 A4 4 0 0 1 43 19 V23 H5 V19 A4 4 0 0 1 9 15 Z";
const FOAM = "M5 23 H43 V37 A4 4 0 0 1 39 41 H9 A4 4 0 0 1 5 37 Z";
const disc = (cx, cy, r) => `M${cx - r} ${cy} A${r} ${r} 0 1 0 ${cx + r} ${cy} A${r} ${r} 0 1 0 ${cx - r} ${cy} Z`;
const B1 = disc(12, 8.5, 3.5);
const B2 = disc(20.5, 6, 2.5);
export default {
  name: "sponge", label: "Sponge", group: "Kitchen", story: "Sponge squeezes, bubbles pop", color: C.base, accent: C.scrub,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="bubbles"><path d="${B1}" fill="${C.foam}"/><path d="${B2}" fill="${C.foam}"/>
    <circle class="hl" cx="11" cy="7.4" r="1" fill="#fff"/></g>
  <g data-part="sponge"><g data-part="block">
    ${solid(FOAM, C, 1.8)}
    <circle class="dt" cx="12" cy="30" r="1.6" fill="${C.shade}"/><circle class="dt" cx="22" cy="34" r="1.2" fill="${C.shade}"/>
    <circle class="dt" cx="33" cy="29" r="1.8" fill="${C.shade}"/><circle class="dt" cx="38" cy="35.5" r="1.1" fill="${C.shade}"/>
    ${solid(PAD, { base: C.scrub, shade: C.scrubShade }, 1)}
    ${gloss(10, 17.2, 10)}</g></g>
</svg>`,
  glyph: `
  <g data-part="bubbles"><path d="${B1}"/><path d="${B2}"/></g>
  <g data-part="sponge"><g data-part="block">
    <path d="${FOAM}"/><circle class="ko dt" cx="12" cy="30" r="1.6"/><circle class="ko dt" cx="33" cy="29" r="1.8"/>
    <path class="t2" d="${PAD}"/><rect class="ko" x="5" y="22" width="38" height="1.8"/></g></g>`,
  line: `
  <g data-part="bubbles"><path class="s lt" d="${B1}"/><path class="s lt" d="${B2}"/></g>
  <g data-part="sponge"><g data-part="block">
    <path class="s" d="${FOAM}"/><path class="s ac" d="${PAD}"/></g></g>`,
  parts: { bubbles: null, sponge: null, block: "sponge" },
  motion: [
    { verb: "press", part: "sponge", depth: 2.5, squash: "block", sfx: "squeak" },
    { verb: "pop", part: "bubbles", scale: 1.3, beats: 2, gap: 120, sfx: "bubble", delay: 120 },
  ],
  pen: { 2: [43.4, 7.4], 3: [21.8, 6.4] },
};
