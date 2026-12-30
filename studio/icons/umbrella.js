import { solid } from "./kit.js";
const C = { base: "#F0508A", shade: "#C02B63", light: "#FFD3E3", handle: "#7A4B2A" };
// Dome with a scalloped hem: four gores between the rib tips at x 4, 14, 24, 34, 44.
const CANOPY = "M4 24 C4 13.5 13 6 24 6 C35 6 44 13.5 44 24 A5 3.2 0 0 0 34 24 A5 3.2 0 0 0 24 24 A5 3.2 0 0 0 14 24 A5 3.2 0 0 0 4 24 Z";
const HANDLE_FILL = "M25.3 22 V38 A4.8 4.8 0 0 1 15.7 38 V37 A1.3 1.3 0 0 1 18.3 37 V38 A2.2 2.2 0 0 0 22.7 38 V22 Z";
export default {
  name: "umbrella", label: "Umbrella", group: "Travel", story: "Canopy folds shut, pops open", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <path d="M24 22 V38 A3.5 3.5 0 0 1 17 38 V37" fill="none" stroke="${C.handle}" stroke-width="2.6" stroke-linecap="round"/>
  <g data-part="canopy">
    <rect class="dt" x="23" y="3" width="2" height="4" rx="1" fill="${C.handle}"/>
    ${solid(CANOPY, C, 1.4)}
    <path class="dt" d="M14 24 C14 15 18 8.5 24 6 C20.5 10 19 16 19 22.5 Z" fill="${C.light}" opacity=".55"/>
    <path class="dt" d="M34 24 C34 15 30 8.5 24 6 C27.5 10 29 16 29 22.5 Z" fill="${C.light}" opacity=".55"/>
    <path class="hl" d="M9 17 C10.5 13 13.5 10.5 17 9" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width="2" stroke-linecap="round"/></g>
</svg>`,
  glyph: `
  <path d="${HANDLE_FILL}"/>
  <g data-part="canopy">
    <rect class="dt" x="23" y="3" width="2" height="4" rx="1"/>
    <path d="${CANOPY}"/>
    <path class="ko dt" d="M14.6 23 C15 15.5 18 10 23 7 C19.5 10.5 16.8 16 16.4 23 Z"/>
    <path class="ko dt" d="M33.4 23 C33 15.5 30 10 25 7 C28.5 10.5 31.2 16 31.6 23 Z"/></g>`,
  line: `
  <path d="M24 24 V38 A3.5 3.5 0 0 1 17 38 V37"/>
  <g data-part="canopy">
    <path class="dt" d="M24 6 V3.5"/>
    <path class="s" d="${CANOPY}"/>
    <path d="M23 7 C17.5 10.5 14.5 16.5 14 24 M25 7 C30.5 10.5 33.5 16.5 34 24"/></g>`,
  parts: { canopy: null },
  motion: [{ verb: "open", part: "canopy", hinge: [24, 15], mode: "fold", axis: "x", fold: 0.22, hold: 260, material: "soft" }],
  pen: { 2: [41, 7.4] },
};
