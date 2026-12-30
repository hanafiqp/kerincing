import { solid } from "./kit.js";
const C = { base: "#FF8A3D", shade: "#D4641B", light: "#FFF0DC", rib: "#B94F10" };
// Zip-up jacket, front view: two front panels meet at the zip, cream lining behind them.
const LINING = "M18.5 7 H29.5 L35 13 V41 H13 V13 Z";
const PANEL_L = "M18.5 5.5 L24 13.5 V42 H14 A2 2 0 0 1 12 40 V14 C12 11 14.5 8.5 18.5 5.5 Z";
const PANEL_R = "M29.5 5.5 L24 13.5 V42 H34 A2 2 0 0 0 36 40 V14 C36 11 33.5 8.5 29.5 5.5 Z";
const SLEEVE = "M9.5 13 A4 4 0 0 1 17.5 13 V34.5 A3 3 0 0 1 14.5 37.5 H12 A2.5 2.5 0 0 1 9.5 35 Z";
const L = `transform="rotate(14 13.5 12)"`, R = `transform="translate(48 0) scale(-1 1) rotate(14 13.5 12)"`;
const sleeve = (a, extra = "") => `<g ${a}><path ${extra} d="${SLEEVE}"/></g>`;
export default {
  name: "jacket", label: "Jacket", group: "Clothing", story: "Zip runs down, jacket opens, zips up", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${[L, R].map((a) => `<g ${a}><path d="${SLEEVE}" fill="${C.shade}"/><path class="dt" d="M9.5 33 H17.5 V34.5 A3 3 0 0 1 14.5 37.5 H12 A2.5 2.5 0 0 1 9.5 35 Z" fill="${C.rib}"/></g>`).join("")}
  <path d="${LINING}" fill="${C.light}"/>
  <g data-part="left">${solid(PANEL_L, C, 1.2)}
    <path class="dt" d="M12 38 H24 V42 H14 A2 2 0 0 1 12 40 Z" fill="${C.rib}"/>
    <path class="dt" d="M15.5 29.5 L19 27" stroke="${C.shade}" stroke-width="2" stroke-linecap="round"/></g>
  <g data-part="right">${solid(PANEL_R, C, 1.2)}
    <path class="dt" d="M36 38 H24 V42 H34 A2 2 0 0 0 36 40 Z" fill="${C.rib}"/>
    <path class="dt" d="M32.5 29.5 L29 27" stroke="${C.shade}" stroke-width="2" stroke-linecap="round"/>
    <rect class="dt" x="23.2" y="13.5" width="1.6" height="28.5" fill="${C.rib}"/>
    <g data-part="pull"><rect x="22.2" y="13.5" width="3.6" height="6" rx="1.6" fill="${C.light}"/></g></g>
</svg>`,
  glyph: `
  ${sleeve(L)}${sleeve(R)}
  <path class="gap" d="${PANEL_L}"/><path class="gap" d="${PANEL_R}"/><path class="ko" d="${LINING}"/>
  <g data-part="left"><path d="${PANEL_L}"/><rect class="ko dt" x="12" y="37" width="12" height="1.6"/></g>
  <g data-part="right"><path d="${PANEL_R}"/><rect class="ko dt" x="24" y="37" width="12" height="1.6"/>
    <rect class="ko" x="23.1" y="13" width="1.8" height="29"/>
    <g data-part="pull"><rect class="ko" x="22" y="14" width="4" height="6.5" rx="1.6"/></g></g>`,
  line: `
  ${sleeve(L, `class="s"`)}${sleeve(R, `class="s"`)}
  <path class="s lt" d="${LINING}"/>
  <g data-part="left"><path class="s" d="${PANEL_L}"/><path class="dt" d="M16 30 L19 28"/></g>
  <g data-part="right"><path class="s" d="${PANEL_R}"/><path class="dt" d="M32 30 L29 28"/>
    <g data-part="pull"><rect class="s lt" x="22" y="14.5" width="4" height="6" rx="1.6"/></g></g>`,
  parts: { left: null, right: null, pull: "right" },
  motion: [
    { verb: "slide", part: "pull", by: [0, 20], hold: 850, material: "zip" },
    { verb: "open", part: "left", hinge: [12, 24], mode: "fold", axis: "x", fold: 0.55, hold: 380, material: "soft", delay: 300 },
    { verb: "open", part: "right", hinge: [36, 24], mode: "fold", axis: "x", fold: 0.55, hold: 380, sfx: "none", delay: 300 },
  ],
  pen: { 0: [56.6, 6.2], 1: [56.6, 6.2] },
};
