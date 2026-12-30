import { solid, gloss } from "./kit.js";
const C = { base: "#FF8A65", shade: "#D9653F", light: "#FFE5DA", sky: "#CFEAFF", cloud: "#FFFFFF", blind: "#F2F0EA", blindShade: "#CFCBC0" };
// A cabin window beside a seat back: the blind rolls up and a cloud drifts past outside.
const FRAME = "M14.5 6 C19.7 6 24 10.3 24 15.5 V28.5 C24 33.7 19.7 38 14.5 38 C9.3 38 5 33.7 5 28.5 V15.5 C5 10.3 9.3 6 14.5 6 Z";
const PANE = "M14.5 10 C17.8 10 20 12.2 20 15.5 V28.5 C20 31.8 17.8 34 14.5 34 C11.2 34 9 31.8 9 28.5 V15.5 C9 12.2 11.2 10 14.5 10 Z";
const BLIND = "M9 15.5 C9 12.2 11.2 10 14.5 10 C17.8 10 20 12.2 20 15.5 V23 H9 Z";
const CLOUD = "M11 31 A2.4 2.4 0 0 1 12.2 26.8 A3 3 0 0 1 17.8 27.6 A1.9 1.9 0 0 1 18 31 Z";
const SEAT = "M37 7 H40 A2.5 2.5 0 0 1 42.5 9.6 L41.5 35 A3 3 0 0 1 38.5 38 H37 V41 H39.5 A1.5 1.5 0 0 1 39.5 44 H28.5 A1.5 1.5 0 0 1 28.5 41 H32 V38 H29 A3 3 0 0 1 26 35 A3 3 0 0 1 29 32 H34 L34.5 9.6 A2.5 2.5 0 0 1 37 7 Z";
const HEADREST = "M36.5 10 H40.5 L40.3 17 H36.4 Z";
export default {
  name: "window-seat", label: "Window seat", group: "Airport", story: "Blind rolls up, a cloud drifts by", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(FRAME, { base: C.light, shade: C.blindShade }, 1.4)}
  <path d="${PANE}" fill="${C.sky}"/>
  <g data-part="cloud"><path d="${CLOUD}" fill="${C.cloud}"/></g>
  <g data-part="blind"><path d="${BLIND}" fill="${C.blind}"/><rect x="12" y="20.2" width="5" height="1.8" rx=".9" fill="${C.blindShade}"/></g>
  ${solid(SEAT, C, 1.6)}
  <path d="${HEADREST}" fill="${C.light}"/>
  <rect class="dt" x="27" y="32.5" width="13" height="1.6" fill="${C.shade}"/>
</svg>`,
  glyph: `
  <path d="${FRAME}"/>
  <path class="ko" d="${PANE}"/>
  <g data-part="cloud"><path d="${CLOUD}"/></g>
  <g data-part="blind"><path d="M10.8 15.5 C10.8 13.2 12.3 11.6 14.5 11.6 C16.7 11.6 18.2 13.2 18.2 15.5 V22 H10.8 Z"/></g>
  <path class="gap" d="${SEAT}"/><path d="${SEAT}"/>
  <path class="ko" d="${HEADREST}"/>`,
  line: `
  <path class="s" d="${FRAME}"/>
  <path class="s lt" d="${PANE}"/>
  <g data-part="cloud"><path class="s lt" d="${CLOUD}"/></g>
  <g data-part="blind"><path class="s" d="${BLIND}"/></g>
  <path class="s" d="${SEAT}"/>
  <path d="M38.4 11.5 V15.5"/>`,
  parts: { cloud: null, blind: null },
  motion: [
    { verb: "open", sfx: "swoosh", part: "blind", hinge: [14.5, 10], mode: "fold", fold: 0.15, hold: 620, material: "soft" },
    { verb: "slide", part: "cloud", by: [1.5, 0], hold: 380, material: "none", delay: 200 },
  ],
  pen: { 0: [8.6, 6.3], 1: 0, 4: [9.2, 7.4] },
};
