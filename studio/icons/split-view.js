import { solid } from "./kit.js";
// Layout family: one 38 x 34 window (x 5..43, y 7..41) with a pane that reaches its edge.
const C = { base: "#6C63FF", shade: "#524bc2" };
const A = { base: "#5FE0B0", shade: "#4cb38d" };
const P = { base: "#FFF6DF", shade: "#E3D3AA" };
const FRAME = "M10 7 H38 A5 5 0 0 1 43 12 V36 A5 5 0 0 1 38 41 H10 A5 5 0 0 1 5 36 V12 A5 5 0 0 1 10 7 Z";
const RING = "M10 7 H38 A5 5 0 0 1 43 12 V36 A5 5 0 0 1 38 41 H10 A5 5 0 0 1 5 36 V12 A5 5 0 0 1 10 7 Z M11 10.5 H37 A2.5 2.5 0 0 1 39.5 13 V35 A2.5 2.5 0 0 1 37 37.5 H11 A2.5 2.5 0 0 1 8.5 35 V13 A2.5 2.5 0 0 1 11 10.5 Z";
const RIGHT = "M24 7 H38 A5 5 0 0 1 43 12 V36 A5 5 0 0 1 38 41 H24 V7 Z";
const HANDLE = "M24 17 H24 A3.5 3.5 0 0 1 27.5 20.5 V27.5 A3.5 3.5 0 0 1 24 31 H24 A3.5 3.5 0 0 1 20.5 27.5 V20.5 A3.5 3.5 0 0 1 24 17 Z";
export default {
  name: "split-view", label: "Split view", group: "Layout", story: "Handle drags the split and lets go", color: C.base, accent: "#5FE0B0",
  body: "ui", size: 1.7, glass: { back: ["right"], top: ["handle"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(FRAME, C, 1.4)}
  <g data-part="right"><path d="${RIGHT}" fill="${A.base}"/></g>
  <g data-part="handle"><path d="${HANDLE}" fill="${P.base}"/></g>
</svg>`,
  glyph: `
  <path fill-rule="evenodd" d="${RING}"/>
  <g data-part="right"><path class="t2" d="${RIGHT}"/></g>
  <g data-part="handle"><path class="gap" d="${HANDLE}"/><path d="${HANDLE}"/></g>`,
  line: `
  <path class="s" d="${FRAME}"/>
  <g data-part="right"><path class="s ac" d="${RIGHT}"/></g>
  <g data-part="handle"><path class="s lt" d="${HANDLE}"/></g>`,
  parts: { right: null, handle: null },
  motion: [
    { verb: "open", part: "right", hinge: [43, 24], mode: "fold", axis: "x", fold: 1.45, hold: 260, sfx: "latch" },
    { verb: "open", part: "handle", hinge: [24, 24], angle: 0, lift: [-8.5, 0], hold: 260, sfx: "none" },
  ],
  pen: { 0: [0.2, 7.4] },
};
