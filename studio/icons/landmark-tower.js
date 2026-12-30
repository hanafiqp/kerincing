import { solid, gloss } from "./kit.js";
const C = { base: "#2EB8C9", shade: "#1D8E9C", light: "#FFF4DD", roof: "#1D8E9C", bell: "#FFC23D", bellShade: "#DB9A12", hand: "#1D5C66" };
// A town clock tower: one square shaft with a pointed roof, an open belfry with a bell under the roof,
// and a big clock face below it. The minute hand ticks on, then the bell swings and tolls.
const ROOF = "M22.7 4.4 A1.6 1.6 0 0 1 25.3 4.4 L35.3 13.5 A1 1 0 0 1 34.7 15 H13.3 A1 1 0 0 1 12.7 13.5 Z";
const BODY = "M15 15 H33 V41.5 A1.5 1.5 0 0 1 31.5 43 H16.5 A1.5 1.5 0 0 1 15 41.5 Z";
const ARCH = "M19 25.5 V22 A5 5 0 0 1 29 22 V25.5 Z";
const BELL = "M21.5 23.2 V21.8 A2.5 2.5 0 0 1 26.5 21.8 V23.2 L27.3 24 A.6 .6 0 0 1 26.9 25 H21.1 A.6 .6 0 0 1 20.7 24 Z";
const FACE = "M17.5 35 A6.5 6.5 0 1 0 30.5 35 A6.5 6.5 0 1 0 17.5 35 Z";
export default {
  name: "landmark-tower", label: "Clock tower", group: "Maps & places", story: "Minute hand ticks, the bell tolls", color: C.base, accent: C.bell,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(BODY, C, 1.4)}
  <path d="${ARCH}" fill="${C.light}"/>
  <g data-part="bell"><path d="${BELL}" fill="${C.bell}"/><rect class="dt" x="21.2" y="23" width="5.6" height="1.2" rx=".6" fill="${C.bellShade}"/></g>
  ${solid(ROOF, { base: C.roof, shade: C.hand }, 1)}
  <path d="${FACE}" fill="${C.light}"/>
  <g class="dt" fill="${C.shade}"><circle cx="24" cy="30" r=".8"/><circle cx="29" cy="35" r=".8"/><circle cx="24" cy="40" r=".8"/><circle cx="19" cy="35" r=".8"/></g>
  <rect x="23.2" y="34.2" width="4.3" height="1.6" rx=".8" fill="${C.hand}"/>
  <g data-part="minute"><rect x="23.2" y="30.2" width="1.6" height="5.6" rx=".8" fill="${C.hand}"/></g>
  <circle cx="24" cy="35" r="1.3" fill="${C.hand}"/>
  ${gloss(17, 17, 2)}
</svg>`,
  glyph: `
  <path d="${BODY}"/>
  <path class="ko" d="${ARCH}"/>
  <g data-part="bell"><path d="${BELL}"/></g>
  <path class="gap" d="${ROOF}"/><path d="${ROOF}"/>
  <path class="ko" d="${FACE}"/>
  <rect x="23" y="34" width="5" height="2" rx="1"/>
  <g data-part="minute"><rect x="23" y="29.8" width="2" height="6.2" rx="1"/></g>`,
  line: `
  <path class="s" d="${BODY}"/>
  <g data-part="bell"><path class="s ac" d="${BELL}"/></g>
  <path class="s" d="${ROOF}"/>
  <path class="s lt" d="${FACE}"/>
  <path d="M24 35 H27"/>
  <g data-part="minute"><path d="M24 35 V30.5"/></g>`,
  parts: { bell: null, minute: null },
  motion: [
    { verb: "spin", part: "minute", pivot: [24, 35], style: "tick", step: 30, steps: 3 },
    { verb: "ring", part: "bell", pivot: [24, 18.5], style: "swing", amp: 22, cycles: 3, tone: "bell", pitch: 660, delay: 800 },
  ],
  pen: { 0: [24.2, 6.5], 2: [4.4, 6.2] },
};
