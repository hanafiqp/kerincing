import { solid, gloss } from "./kit.js";
const C = { base: "#60A5FA", shade: "#3B82E0", light: "#DCEBFF", loop: "#3B82E0" };
// A pleated face mask with ear loops. It puffs out and in, like a breath.
const BODY = "M11 15 Q24 10 37 15 V30 Q24 38 11 30 Z";
const LOOP_L = "M11 15.25 H9 A3.25 3.25 0 0 0 5.75 18.5 V27 A3.25 3.25 0 0 0 9 30.25 H11 V27.75 H9 A0.75 0.75 0 0 1 8.25 27 V18.5 A0.75 0.75 0 0 1 9 17.75 H11 Z";
const LOOP_R = "M37 15.25 H39 A3.25 3.25 0 0 1 42.25 18.5 V27 A3.25 3.25 0 0 1 39 30.25 H37 V27.75 H39 A0.75 0.75 0 0 0 39.75 27 V18.5 A0.75 0.75 0 0 0 39 17.75 H37 Z";
const LINE_L = "M11 16.5 H9 A2 2 0 0 0 7 18.5 V27 A2 2 0 0 0 9 29 H11";
const LINE_R = "M37 16.5 H39 A2 2 0 0 1 41 18.5 V27 A2 2 0 0 1 39 29 H37";
const PLEATS = "M15.5 20 Q24 17.5 32.5 20 M15.5 26.5 Q24 24 32.5 26.5";
export default {
  name: "face-mask", label: "Face mask", group: "Health", story: "Mask puffs out with each breath", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="mask">
    <path d="${LOOP_L}" fill="${C.loop}"/><path d="${LOOP_R}" fill="${C.loop}"/>
    ${solid(BODY, C, 1.6)}
    <path d="${PLEATS}" fill="none" stroke="${C.light}" stroke-width="1.8" stroke-linecap="round"/>
    <path class="dt" d="M18 14.2 Q24 12.6 30 14.2" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round" opacity=".7"/></g>
</svg>`,
  glyph: `
  <g data-part="mask"><path d="${LOOP_L}"/><path d="${LOOP_R}"/><path d="${BODY}"/>
    <path class="ko" d="M15.5 19.1 Q24 16.6 32.5 19.1 V20.9 Q24 18.4 15.5 20.9 Z M15.5 25.6 Q24 23.1 32.5 25.6 V27.4 Q24 24.9 15.5 27.4 Z"/></g>`,
  line: `
  <g data-part="mask"><path d="${LINE_L}"/><path d="${LINE_R}"/><path class="s" d="${BODY}"/><path d="${PLEATS}"/></g>`,
  parts: { mask: null },
  motion: [{ verb: "pop", sfx: "wind", part: "mask", scale: 1.08, beats: 2, gap: 240, tone: "none" }],
  pen: { 2: [13.4, 6.2] },
};
