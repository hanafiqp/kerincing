import { solid } from "./kit.js";
const C = { base: "#35A7F2", shade: "#1B7CC0", light: "#FFF6DE" };
// Laid flat, like on a folding table: the sleeves are their own pieces, hinged on the shoulder seams.
const BODY = "M17.5 6 C19.5 10.5 28.5 10.5 30.5 6 L35 8 V39.5 A2.5 2.5 0 0 1 32.5 42 H15.5 A2.5 2.5 0 0 1 13 39.5 V8 Z";
const SLEEVE_L = "M14 7.6 L4.8 14.6 A1.6 1.6 0 0 0 4.4 16.8 L8.4 22.6 A1.6 1.6 0 0 0 10.8 23 L14 20.4 Z";
const SLEEVE_R = "M34 7.6 L43.2 14.6 A1.6 1.6 0 0 1 43.6 16.8 L39.6 22.6 A1.6 1.6 0 0 1 37.2 23 L34 20.4 Z";
const STAR = "M24 19.6 L26.1 23.9 L30.8 24.5 L27.4 27.8 L28.2 32.4 L24 30.2 L19.8 32.4 L20.6 27.8 L17.2 24.5 L21.9 23.9 Z";
export default {
  name: "t-shirt", label: "T-shirt", group: "Clothing", story: "Sleeves fold in, unfold, star print pops", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(BODY, C, 1.4)}
  <path class="dt" d="M17.5 6 C19.5 10.5 28.5 10.5 30.5 6 L32.4 6.9 C29.6 12.9 18.4 12.9 15.6 6.9 Z" fill="${C.shade}"/>
  <g data-part="star"><path d="${STAR}" fill="${C.light}" stroke="${C.light}" stroke-width="1.6" stroke-linejoin="round"/></g>
  <g data-part="sleeveL"><path d="${SLEEVE_L}" fill="${C.shade}"/><path class="dt" d="M5.6 18.4 L7.2 17.4 L10.8 22.6 L9.6 23.4 Z" fill="${C.light}" opacity=".6"/></g>
  <g data-part="sleeveR"><path d="${SLEEVE_R}" fill="${C.shade}"/><path class="dt" d="M42.4 18.4 L40.8 17.4 L37.2 22.6 L38.4 23.4 Z" fill="${C.light}" opacity=".6"/></g>
</svg>`,
  glyph: `
  <path d="${BODY}"/>
  <g data-part="star"><path class="ko" d="${STAR}"/></g>
  <g data-part="sleeveL"><path class="gap" d="${SLEEVE_L}"/><path d="${SLEEVE_L}"/></g>
  <g data-part="sleeveR"><path class="gap" d="${SLEEVE_R}"/><path d="${SLEEVE_R}"/></g>`,
  line: `
  <path class="s" d="${BODY}"/>
  <g data-part="star"><path class="s lt" d="${STAR}"/></g>
  <g data-part="sleeveL"><path class="s" d="${SLEEVE_L}"/></g>
  <g data-part="sleeveR"><path class="s" d="${SLEEVE_R}"/></g>`,
  parts: { star: null, sleeveL: null, sleeveR: null },
  motion: [
    { verb: "open", part: "sleeveL", hinge: [14, 15], mode: "fold", axis: "x", fold: -0.9, hold: 420, material: "soft", sfx: "rustle" },
    { verb: "open", part: "sleeveR", hinge: [34, 15], mode: "fold", axis: "x", fold: -0.9, hold: 280, material: "soft", sfx: "none", delay: 140 },
    { verb: "pop", part: "star", scale: 1.3, delay: 860 },
  ],
  pen: { 0: [42.2, 7.4] },
};
