import { solid } from "./kit.js";
// Layout family: one 38 x 34 window (x 5..43, y 7..41) with a pane that reaches its edge.
const C = { base: "#FF7A45", shade: "#c25d34" };
const A = { base: "#7FE0D0", shade: "#66b3a6" };
const P = { base: "#FFF6DF", shade: "#E3D3AA" };
const FRAME = "M10 7 H38 A5 5 0 0 1 43 12 V36 A5 5 0 0 1 38 41 H10 A5 5 0 0 1 5 36 V12 A5 5 0 0 1 10 7 Z";
const RING = "M10 7 H38 A5 5 0 0 1 43 12 V36 A5 5 0 0 1 38 41 H10 A5 5 0 0 1 5 36 V12 A5 5 0 0 1 10 7 Z M11 10.5 H37 A2.5 2.5 0 0 1 39.5 13 V35 A2.5 2.5 0 0 1 37 37.5 H11 A2.5 2.5 0 0 1 8.5 35 V13 A2.5 2.5 0 0 1 11 10.5 Z";
const PANEL = "M30 7 H38 A5 5 0 0 1 43 12 V36 A5 5 0 0 1 38 41 H30 V7 Z";
const CHEV = "M15.5 19 L20.5 24 L15.5 29";
const CHEV_F = "M16.7 17.8 L21.7 22.8 A1.7 1.7 0 0 1 19.3 25.2 L14.3 20.2 A1.7 1.7 0 0 1 16.7 17.8 Z M21.7 25.2 L16.7 30.2 A1.7 1.7 0 0 1 14.3 27.8 L19.3 22.8 A1.7 1.7 0 0 1 21.7 25.2 Z";
export default {
  name: "panel-right", label: "Right panel", group: "Layout", story: "Right panel tucks away and slides back", color: C.base, accent: "#7FE0D0",
  body: "ui", size: 1.5, glass: { back: ["panel"], top: ["chevron"] },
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
    { verb: "open", part: "panel", hinge: [43, 24], mode: "fold", axis: "x", fold: 0, hold: 300, sfx: "latch" },
    { verb: "open", part: "chevron", hinge: [18, 24], angle: 180, hold: 300, sfx: "none" },
  ],
  pen: { 0: [5.6, 7.4] },
};
