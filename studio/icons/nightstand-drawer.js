import { solid, gloss } from "./kit.js";
const C = { base: "#C98A4B", shade: "#9A6330", light: "#F0D2AE", front: "#DDA266" };
const TOP = "M7 10 H41 A2 2 0 0 1 41 14 H7 A2 2 0 0 1 7 10 Z";
const BODY = "M8 14 H40 V35 A3 3 0 0 1 37 38 V41.5 A1.5 1.5 0 0 1 35.5 43 A1.5 1.5 0 0 1 34 41.5 V38 H14 V41.5 A1.5 1.5 0 0 1 12.5 43 A1.5 1.5 0 0 1 11 41.5 V38 A3 3 0 0 1 8 35 Z";
export default {
  name: "nightstand-drawer", label: "Nightstand", group: "Room", story: "Top drawer slides out toward you", color: C.base,
  body: "wood", size: 1.2,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(BODY, C, 1.5)}
  ${solid(TOP, C, 1.2)}${gloss(9, 10.8, 12)}
  <rect x="11" y="28" width="26" height="7" rx="3" fill="${C.front}"/>
  <circle cx="24" cy="31.5" r="1.6" fill="${C.light}"/>
  <g data-part="drawer">
    <rect class="sh" x="11" y="18" width="26" height="8" rx="3" fill="${C.shade}"/>
    <rect x="11" y="17" width="26" height="8" rx="3" fill="${C.front}"/>
    <rect class="dt" x="13" y="18.5" width="22" height="5" rx="1" fill="none" stroke="${C.shade}" stroke-opacity=".45" stroke-width="1.2"/>
    <circle cx="24" cy="21" r="1.6" fill="${C.light}"/></g>
</svg>`,
  glyph: `
  <path d="${BODY}"/><path d="${TOP}"/>
  <rect class="gap" x="11" y="28" width="26" height="7" rx="3"/><rect x="11" y="28" width="26" height="7" rx="3"/><circle class="ko" cx="24" cy="31.5" r="1.6"/>
  <g data-part="drawer"><rect class="gap" x="11" y="17" width="26" height="8" rx="3"/><rect x="11" y="17" width="26" height="8" rx="3"/><circle class="ko" cx="24" cy="21" r="1.6"/></g>`,
  line: `
  <path class="s" d="${BODY}"/><circle class="dot" cx="24" cy="32" r="1.6"/>
  <g data-part="drawer"><rect class="s" x="8" y="14" width="32" height="12" rx="3"/><circle class="dot" cx="24" cy="20" r="1.6"/></g>
  <path class="s" d="${TOP}"/>`,
  parts: { drawer: null },
  motion: [{ verb: "slide", part: "drawer", by: [0, 6], grow: 1.14, hold: 450, material: "drawer" }],
  pen: { 0: [71.6, 7.4], 4: "M41.69 12 L6.31 12" },
};
