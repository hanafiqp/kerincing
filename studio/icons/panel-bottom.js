import { solid } from "./kit.js";
// Layout family: one 38 x 34 window (x 5..43, y 7..41) with a pane that reaches its edge.
const C = { base: "#A35CF0", shade: "#7c46b6" };
const A = { base: "#FFB84D", shade: "#cc933e" };
const P = { base: "#FFF6DF", shade: "#E3D3AA" };
const FRAME = "M10 7 H38 A5 5 0 0 1 43 12 V36 A5 5 0 0 1 38 41 H10 A5 5 0 0 1 5 36 V12 A5 5 0 0 1 10 7 Z";
const RING = "M10 7 H38 A5 5 0 0 1 43 12 V36 A5 5 0 0 1 38 41 H10 A5 5 0 0 1 5 36 V12 A5 5 0 0 1 10 7 Z M11 10.5 H37 A2.5 2.5 0 0 1 39.5 13 V35 A2.5 2.5 0 0 1 37 37.5 H11 A2.5 2.5 0 0 1 8.5 35 V13 A2.5 2.5 0 0 1 11 10.5 Z";
const PANEL = "M5 28.5 H43 V36 A5 5 0 0 1 38 41 H10 A5 5 0 0 1 5 36 V28.5 Z";
const CHEV = "M19 15.5 L24 20.5 L29 15.5";
const CHEV_F = "M20.2 14.3 L25.2 19.3 A1.7 1.7 0 0 1 22.8 21.7 L17.8 16.7 A1.7 1.7 0 0 1 20.2 14.3 Z M22.8 19.3 L27.8 14.3 A1.7 1.7 0 0 1 30.2 16.7 L25.2 21.7 A1.7 1.7 0 0 1 22.8 19.3 Z";
export default {
  name: "panel-bottom", label: "Bottom panel", group: "Layout", story: "Bottom panel drops away and rises back", color: C.base, accent: "#FFB84D",
  body: "ui", size: 1.6, glass: { back: ["panel"], top: ["chevron"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(FRAME, C, 1.4)}
  <g data-part="panel"><path d="${PANEL}" fill="${A.base}"/></g>
  <g data-part="chevron"><path d="${CHEV}" fill="none" stroke="${P.base}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></g>
</svg>`,
  glyph: `
  <path fill-rule="evenodd" d="${RING}"/>
  <g data-part="panel"><path class="t2" d="${PANEL}"/></g>
  <g data-part="chevron"><path d="${CHEV_F}"/></g>`,
  line: `
  <path class="s" d="${FRAME}"/>
  <g data-part="panel"><path class="s ac" d="${PANEL}"/></g>
  <g data-part="chevron"><path d="${CHEV}"/></g>`,
  parts: { panel: null, chevron: null },
  motion: [
    { verb: "open", part: "panel", hinge: [24, 41], mode: "fold", axis: "y", fold: 0, hold: 300, sfx: "latch" },
    { verb: "open", part: "chevron", hinge: [24, 18], angle: 180, hold: 300, sfx: "none" },
  ],
  pen: { 0: [37.4, 7.4] },
};
