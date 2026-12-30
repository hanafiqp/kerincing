import { solid, gloss } from "./kit.js";
const C = { base: "#F5B82E", shade: "#C98C0A", light: "#FFF1CC", crema: "#E3A35A", coffee: "#7A4126" };
// A small demitasse on a wide saucer, crema showing in the rim. The cup lifts for a sip and is set
// back down, rattling on the saucer with two little clinks. The rattle runs on an inner group
// (clink) so it does not override the lift on the outer one.
const RIM = "M14 18 A9 2.4 0 0 1 32 18 A9 2.4 0 0 1 14 18 Z";
const CREMA = "M15.8 18.2 A7.2 1.6 0 0 1 30.2 18.2 A7.2 1.6 0 0 1 15.8 18.2 Z";
const CUP = "M14 18 A9 2.4 0 0 0 32 18 V24 C32 30.5 28.5 34.5 23 34.5 C17.5 34.5 14 30.5 14 24 Z";
const HANDLE = "M31.6 21.5 H34 A3.5 3.5 0 0 1 34 28.5 H30.6";
const SAUCER = "M5.5 34.5 H42.5 A1.5 1.5 0 0 1 43.6 37 C41.4 39.6 37.6 41 33 41 H15 C10.4 41 6.6 39.6 4.4 37 A1.5 1.5 0 0 1 5.5 34.5 Z";
export default {
  name: "espresso-cup", label: "Espresso cup", group: "Drinks", story: "Cup lifts, clinks back on its saucer", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(SAUCER, C, 1.4)}
  <rect class="dt" x="16" y="36.5" width="16" height="1.6" rx=".8" fill="${C.shade}" opacity=".5"/>
  <g data-part="cup"><g data-part="clink">
    <path class="sh" d="${HANDLE}" fill="none" stroke="${C.shade}" stroke-width="3" stroke-linecap="round" transform="translate(0 1.2)"/><path d="${HANDLE}" fill="none" stroke="${C.base}" stroke-width="3" stroke-linecap="round"/>
    <path d="${RIM}" fill="${C.light}"/><path d="${CREMA}" fill="${C.crema}"/>
    ${solid(CUP, C, 1.2)}
    ${gloss(17, 22, 4)}</g></g>
</svg>`,
  glyph: `
  <path d="${SAUCER}"/>
  <g data-part="cup"><g data-part="clink">
    <path d="M31.6 19.5 H34 A5.5 5.5 0 0 1 34 30.5 H30.6 V26.5 H34 A1.5 1.5 0 0 0 34 23.5 H31.6 Z"/>
    <path d="${RIM}"/><path class="ko" d="${CREMA}"/>
    <path class="gap" d="${CUP}"/><path d="${CUP}"/></g></g>`,
  line: `
  <path class="s" d="${SAUCER}"/>
  <g data-part="cup"><g data-part="clink">
    <path d="${HANDLE}"/>
    <path class="s lt" d="${RIM}"/>
    <path class="s" d="${CUP}"/></g></g>`,
  parts: { cup: null, clink: "cup" },
  motion: [
    { verb: "slide", part: "cup", by: [0, -6], hold: 220, material: "none" },
    { verb: "ring", sfx: "clink", part: "clink", pivot: [23, 34.5], style: "rattle", amp: 4, tone: "bell", pitch: 3136, delay: 560 },
  ],
  pen: { 0: "M42.76 36.92 L37.87 37.33 Q32.97 37.75 28.06 37.75 L19.05 37.75 Q14.43 37.75 9.83 37.3 L5.24 36.86", 2: "M15.3 18.03 L30.7 18.03", 3: [52.4, 5.6] },
};
