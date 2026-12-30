import { solid } from "./kit.js";
// Layout family: one 38 x 34 window (x 5..43, y 7..41) with a pane that reaches its edge.
const C = { base: "#4C7DFF", shade: "#3a5fc2" };
const A = { base: "#FFC933", shade: "#cca129" };
const P = { base: "#FFF6DF", shade: "#E3D3AA" };
const FRAME = "M10 7 H38 A5 5 0 0 1 43 12 V36 A5 5 0 0 1 38 41 H10 A5 5 0 0 1 5 36 V12 A5 5 0 0 1 10 7 Z";
const RING = "M10 7 H38 A5 5 0 0 1 43 12 V36 A5 5 0 0 1 38 41 H10 A5 5 0 0 1 5 36 V12 A5 5 0 0 1 10 7 Z M11 10.5 H37 A2.5 2.5 0 0 1 39.5 13 V35 A2.5 2.5 0 0 1 37 37.5 H11 A2.5 2.5 0 0 1 8.5 35 V13 A2.5 2.5 0 0 1 11 10.5 Z";
const PANEL = "M10 7 H18 V41 H10 A5 5 0 0 1 5 36 V12 A5 5 0 0 1 10 7 Z";
const CHEV = "M32.5 19 L27.5 24 L32.5 29";
const CHEV_F = "M33.7 20.2 L28.7 25.2 A1.7 1.7 0 0 1 26.3 22.8 L31.3 17.8 A1.7 1.7 0 0 1 33.7 20.2 Z M28.7 22.8 L33.7 27.8 A1.7 1.7 0 0 1 31.3 30.2 L26.3 25.2 A1.7 1.7 0 0 1 28.7 22.8 Z";
export default {
  name: "panel-left", label: "Left panel", group: "Layout", story: "Left panel tucks away and slides back", color: C.base, accent: "#FFC933",
  body: "ui", size: 1.4, glass: { back: ["panel"], top: ["chevron"] },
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
    { verb: "open", part: "panel", hinge: [5, 24], mode: "fold", axis: "x", fold: 0, hold: 300, sfx: "latch" },
    { verb: "open", part: "chevron", hinge: [30, 24], angle: 180, hold: 300, sfx: "none" },
  ],
  pen: { 0: [37.4, 7.4] },
};
