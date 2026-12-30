import { solid } from "./kit.js";
const C = { base: "#4C7DFF", shade: "#3a5fc2" };
const A = { base: "#FFC933", shade: "#cca129" };
const P = { base: "#FFF6DF", shade: "#E3D3AA" };
const CARD = "M10 5 H38 A5 5 0 0 1 43 10 V38 A5 5 0 0 1 38 43 H10 A5 5 0 0 1 5 38 V10 A5 5 0 0 1 10 5 Z";
const CARD_RING = "M10 5 H38 A5 5 0 0 1 43 10 V38 A5 5 0 0 1 38 43 H10 A5 5 0 0 1 5 38 V10 A5 5 0 0 1 10 5 Z M10.2 17 H37.8 A2 2 0 0 1 39.8 19 V37.8 A2 2 0 0 1 37.8 39.8 H10.2 A2 2 0 0 1 8.2 37.8 V19 A2 2 0 0 1 10.2 17 Z";
const HEAD = "M10 5 H38 A5 5 0 0 1 43 10 V17 H5 V10 A5 5 0 0 1 10 5 Z";
const PREV = "M13.5 8.2 L10.5 11 L13.5 13.8";
const PREV_F = "M14.46 9.22 L11.46 12.02 A1.4 1.4 0 0 1 9.54 9.98 L12.54 7.18 A1.4 1.4 0 0 1 14.46 9.22 Z M11.46 9.98 L14.46 12.78 A1.4 1.4 0 0 1 12.54 14.82 L9.54 12.02 A1.4 1.4 0 0 1 11.46 9.98 Z";
const NEXT = "M34.5 8.2 L37.5 11 L34.5 13.8";
const NEXT_F = "M35.46 7.18 L38.46 9.98 A1.4 1.4 0 0 1 36.54 12.02 L33.54 9.22 A1.4 1.4 0 0 1 35.46 7.18 Z M38.46 12.02 L35.46 14.82 A1.4 1.4 0 0 1 33.54 12.78 L36.54 9.98 A1.4 1.4 0 0 1 38.46 12.02 Z";
const PICK = "M18.7 20.5 H21.7 A3 3 0 0 1 24.7 23.5 V26.5 A3 3 0 0 1 21.7 29.5 H18.7 A3 3 0 0 1 15.7 26.5 V23.5 A3 3 0 0 1 18.7 20.5 Z";
export default {
  name: "date-picker", label: "Date picker", group: "Form controls", story: "Picked day hops along the week", color: C.base, accent: "#FFC933",
  body: "ui", size: 0.85, glass: { back: ["pick"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(CARD, P, 1.4)}
  <path d="${HEAD}" fill="${C.base}"/>
  <g data-part="prev"><path d="${PREV}" fill="none" stroke="${P.base}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></g>
  <g data-part="next"><path d="${NEXT}" fill="none" stroke="${P.base}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></g>
  <circle cx="12.5" cy="25" r="1.9" fill="${C.base}"/><circle cx="20.2" cy="25" r="1.9" fill="${C.base}"/><circle cx="27.8" cy="25" r="1.9" fill="${C.base}"/><circle cx="35.5" cy="25" r="1.9" fill="${C.base}"/><circle cx="12.5" cy="35" r="1.9" fill="${C.base}"/><circle cx="20.2" cy="35" r="1.9" fill="${C.base}"/><circle cx="27.8" cy="35" r="1.9" fill="${C.base}"/>
  <g data-part="pick"><path d="${PICK}" fill="${A.base}"/></g>
</svg>`,
  glyph: `
  <path fill-rule="evenodd" d="${CARD_RING}"/>
  <g data-part="prev"><path class="ko" d="${PREV_F}"/></g>
  <g data-part="next"><path class="ko" d="${NEXT_F}"/></g>
  <circle cx="12.5" cy="25" r="1.9"/><circle cx="20.2" cy="25" r="1.9"/><circle cx="27.8" cy="25" r="1.9"/><circle cx="35.5" cy="25" r="1.9"/><circle cx="12.5" cy="35" r="1.9"/><circle cx="20.2" cy="35" r="1.9"/><circle cx="27.8" cy="35" r="1.9"/>
  <g data-part="pick"><path class="gap" d="${PICK}"/><path class="t2" d="${PICK}"/></g>`,
  line: `
  <path class="s lt" d="${CARD}"/>
  <path class="s" d="${HEAD}"/>
  <g data-part="prev"><path d="${PREV}"/></g>
  <g data-part="next"><path d="${NEXT}"/></g>
  <circle class="dot" cx="12.5" cy="25" r="1.6"/><circle class="dot" cx="20.2" cy="25" r="1.6"/><circle class="dot" cx="27.8" cy="25" r="1.6"/><circle class="dot" cx="35.5" cy="25" r="1.6"/><circle class="dot" cx="12.5" cy="35" r="1.6"/><circle class="dot" cx="20.2" cy="35" r="1.6"/><circle class="dot" cx="27.8" cy="35" r="1.6"/>
  <g data-part="pick"><path class="s ac" d="${PICK}"/></g>`,
  parts: { prev: null, next: null, pick: null },
  motion: [
    { verb: "press", part: "next", depth: 1, sfx: "step" },
    { verb: "slide", part: "pick", by: [15.3, 0], hold: 320, material: "switch", delay: 60, sfx: "none" },
  ],
  pen: { 0: [50, 7.4] },
};
