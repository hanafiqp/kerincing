import { solid, gloss } from "./kit.js";
const C = { base: "#F5BE2E", shade: "#CC9410", light: "#FFF3C9", leaf: "#4FA845", leafShade: "#357F2E", egg: "#FFFDF6", chili: "#E2483D" };
// Tumpeng: a cone of yellow rice (nasi kuning) on a round tray lined with banana leaf, side dishes at its foot.
// At a thanksgiving (syukuran) the tip is cut off and offered first to the eldest or most honoured guest.
const TRAY = "M4.5 37.5 C4.5 34.5 13 33 24 33 C35 33 43.5 34.5 43.5 37.5 C43.5 40.5 35 42.5 24 42.5 C13 42.5 4.5 40.5 4.5 37.5 Z";
const CONE = "M19.6 14.6 Q24 16 28.4 14.6 C31.8 20 35.2 27 37.4 34.6 Q24 39.6 10.6 34.6 C12.8 27 16.2 20 19.6 14.6 Z";
// Two halved boiled eggs at the foot of the cone (classic tumpeng side dish).
const EGGS = "M7.6 37.6 A3.6 2.6 0 1 1 14.8 37.6 A3.6 2.6 0 1 1 7.6 37.6 Z M33.2 37.6 A3.6 2.6 0 1 1 40.4 37.6 A3.6 2.6 0 1 1 33.2 37.6 Z";
const TIP = "M24 5.5 C25 5.5 27.6 11.6 28.4 14.6 Q24 16 19.6 14.6 C20.4 11.6 23 5.5 24 5.5 Z";
export default {
  name: "tumpeng", label: "Tumpeng", group: "Indonesia", story: "Tip lifted off for the eldest", color: C.base, accent: C.leaf,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(TRAY, { base: C.leaf, shade: C.leafShade }, 1.4)}
  <path class="dt" d="M7 36 L9 34.6 L11 36 L13 34.4 M35 34.4 L37 36 L39 34.6 L41 36" fill="none" stroke="${C.leafShade}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
  ${solid(CONE, C, 1.2)}
  <path class="dt" d="M14 30 Q24 33 34 30" fill="none" stroke="${C.shade}" stroke-width="1.6" stroke-linecap="round" opacity=".6"/>
  ${gloss(18.5, 22, 3)}
  <path d="${EGGS}" fill="${C.egg}"/>
  <g class="dt" fill="${C.base}"><circle cx="11.2" cy="37.6" r="1.2"/><circle cx="36.8" cy="37.6" r="1.2"/></g>
  <g data-part="tip">${solid(TIP, C, 1)}
    <path class="dt" d="M24 5.6 C25.5 3.6 27 3.4 28 4" fill="none" stroke="${C.chili}" stroke-width="1.6" stroke-linecap="round"/></g>
</svg>`,
  glyph: `
  <path d="${TRAY}"/>
  <path class="gap" d="${CONE}"/><path d="${CONE}"/><path class="ko" d="${EGGS}"/>
  <g data-part="tip"><path class="gap" d="${TIP}"/><path d="${TIP}"/></g>`,
  line: `
  <path class="s ac" d="${TRAY}"/>
  <path class="s" d="${CONE}"/><path class="s lt" d="${EGGS}"/>
  <g data-part="tip"><path class="s" d="${TIP}"/></g>`,
  parts: { tip: null },
  motion: [{ verb: "slide", sfx: "success", part: "tip", by: [3, -5], hold: 600, material: "none" }],
  pen: { 0: [59, 6.2], 1: [15.8, 6.2] },
};
