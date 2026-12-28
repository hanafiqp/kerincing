import { solid, gloss } from "./kit.js";
const C = { base: "#C98A4B", shade: "#9A6330", light: "#F0D2AE", front: "#DDA266" };
const TOP = "M7 10 H41 A2 2 0 0 1 43 12 V14 H5 V12 A2 2 0 0 1 7 10 Z";
const BODY = "M8 14 H40 V38 H38 V43 H34 V38 H14 V43 H10 V38 H8 Z";
export default {
  name: "nightstand-drawer", label: "Nightstand", group: "Room", story: "Top drawer slides out toward you", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(BODY, C, 1.5)}
  ${solid(TOP, C, 1.2)}${gloss(9, 10.8, 12)}
  <rect x="11" y="28" width="26" height="7" rx="1.5" fill="${C.front}"/>
  <circle cx="24" cy="31.5" r="1.6" fill="${C.light}"/>
  <g data-part="drawer">
    <rect class="sh" x="11" y="18" width="26" height="8" rx="1.5" fill="${C.shade}"/>
    <rect x="11" y="17" width="26" height="8" rx="1.5" fill="${C.front}"/>
    <rect class="dt" x="13" y="18.5" width="22" height="5" rx="1" fill="none" stroke="${C.shade}" stroke-opacity=".45" stroke-width="1.2"/>
    <circle cx="24" cy="21" r="1.6" fill="${C.light}"/></g>
</svg>`,
  glyph: `
  <path d="${BODY}"/><path d="${TOP}"/>
  <rect class="gap" x="11" y="28" width="26" height="7" rx="1.5"/><rect x="11" y="28" width="26" height="7" rx="1.5"/><circle class="ko" cx="24" cy="31.5" r="1.6"/>
  <g data-part="drawer"><rect class="gap" x="11" y="17" width="26" height="8" rx="1.5"/><rect x="11" y="17" width="26" height="8" rx="1.5"/><circle class="ko" cx="24" cy="21" r="1.6"/></g>`,
  line: `
  <path class="s" d="${BODY}"/><circle class="dot" cx="24" cy="32" r="1.6"/>
  <g data-part="drawer"><rect class="s" x="8" y="14" width="32" height="12" rx="1"/><circle class="dot" cx="24" cy="20" r="1.6"/></g>
  <path class="s" d="${TOP}"/>`,
  parts: { drawer: null },
  motion: [{ verb: "slide", part: "drawer", by: [0, 6], grow: 1.14, hold: 450, material: "drawer" }],
};
