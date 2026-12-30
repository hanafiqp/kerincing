import { solid } from "./kit.js";
// Layout family: one 38 x 34 window (x 5..43, y 7..41) with a pane that reaches its edge.
const C = { base: "#2FBF71", shade: "#249156" };
const A = { base: "#FFC933", shade: "#cca129" };
const P = { base: "#FFF6DF", shade: "#E3D3AA" };
const BOARD = "M10 7 H38 A5 5 0 0 1 43 12 V36 A5 5 0 0 1 38 41 H10 A5 5 0 0 1 5 36 V12 A5 5 0 0 1 10 7 Z";
const BOARD_RING = "M10 7 H38 A5 5 0 0 1 43 12 V36 A5 5 0 0 1 38 41 H10 A5 5 0 0 1 5 36 V12 A5 5 0 0 1 10 7 Z M11 10 H37 A3 3 0 0 1 40 13 V35 A3 3 0 0 1 37 38 H11 A3 3 0 0 1 8 35 V13 A3 3 0 0 1 11 10 Z";
const TODO = "M13 13 H15.5 A2 2 0 0 1 17.5 15 V33 A2 2 0 0 1 15.5 35 H13 A2 2 0 0 1 11 33 V15 A2 2 0 0 1 13 13 Z";
const DOING = "M22.75 13 H25.25 A2 2 0 0 1 27.25 15 V19 A2 2 0 0 1 25.25 21 H22.75 A2 2 0 0 1 20.75 19 V15 A2 2 0 0 1 22.75 13 Z";
const DONE = "M32.5 13 H35 A2 2 0 0 1 37 15 V19 A2 2 0 0 1 35 21 H32.5 A2 2 0 0 1 30.5 19 V15 A2 2 0 0 1 32.5 13 Z";
const CARD = "M22.75 25 H25.25 A2 2 0 0 1 27.25 27 V31 A2 2 0 0 1 25.25 33 H22.75 A2 2 0 0 1 20.75 31 V27 A2 2 0 0 1 22.75 25 Z";
export default {
  name: "layout-kanban", label: "Kanban board", group: "Layout", story: "A card moves to the next column", color: C.base, accent: "#FFC933",
  body: "ui", size: 1, glass: { back: ["card"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(BOARD, C, 1.4)}
  <path d="${TODO}" fill="${P.base}"/>
  <path d="${DOING}" fill="${P.base}"/>
  <path d="${DONE}" fill="${P.base}"/>
  <g data-part="card"><path d="${CARD}" fill="${A.base}"/></g>
</svg>`,
  glyph: `
  <path fill-rule="evenodd" d="${BOARD_RING}"/>
  <path d="${TODO}"/>
  <path d="${DOING}"/>
  <path d="${DONE}"/>
  <g data-part="card"><path class="t2" d="${CARD}"/></g>`,
  line: `
  <path class="s" d="${BOARD}"/>
  <path class="s lt" d="${TODO}"/>
  <path class="s lt" d="${DOING}"/>
  <path class="s lt" d="${DONE}"/>
  <g data-part="card"><path class="s ac" d="${CARD}"/></g>`,
  parts: { card: null },
  motion: [
    { verb: "slide", part: "card", by: [9.75, 0], hold: 380, material: "switch", sfx: "card" },
  ],
  pen: { 0: [37.4, 7.4], 1: "M14.25 14.3 L14.25 33.7" },
};
