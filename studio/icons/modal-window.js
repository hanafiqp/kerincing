import { solid } from "./kit.js";
// Layout family: one 38 x 34 window (x 5..43, y 7..41) with a pane that reaches its edge.
const C = { base: "#12AFCB", shade: "#0e859a" };
const A = { base: "#FF6B6B", shade: "#cc5656" };
const P = { base: "#FFF6DF", shade: "#E3D3AA" };
const FRAME = "M10 7 H38 A5 5 0 0 1 43 12 V36 A5 5 0 0 1 38 41 H10 A5 5 0 0 1 5 36 V12 A5 5 0 0 1 10 7 Z";
const RING = "M10 7 H38 A5 5 0 0 1 43 12 V36 A5 5 0 0 1 38 41 H10 A5 5 0 0 1 5 36 V12 A5 5 0 0 1 10 7 Z M11 10.5 H37 A2.5 2.5 0 0 1 39.5 13 V35 A2.5 2.5 0 0 1 37 37.5 H11 A2.5 2.5 0 0 1 8.5 35 V13 A2.5 2.5 0 0 1 11 10.5 Z";
const DIALOG = "M15.5 13.5 H32.5 A4 4 0 0 1 36.5 17.5 V30.5 A4 4 0 0 1 32.5 34.5 H15.5 A4 4 0 0 1 11.5 30.5 V17.5 A4 4 0 0 1 15.5 13.5 Z";
const TITLE = "M17 19.5 L27 19.5";
const TITLE_F = "M17 18 L27 18 A1.5 1.5 0 0 1 27 21 L17 21 A1.5 1.5 0 0 1 17 18 Z";
const OK = "M25.2 24.5 H29.8 A2.2 2.2 0 0 1 32 26.7 V27.8 A2.2 2.2 0 0 1 29.8 30 H25.2 A2.2 2.2 0 0 1 23 27.8 V26.7 A2.2 2.2 0 0 1 25.2 24.5 Z";
export default {
  name: "modal-window", label: "Modal window", group: "Layout", story: "Dialog pops up over the page", color: C.base, accent: "#FF6B6B",
  body: "ui", size: 1.1, glass: { front: ["dialog"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(FRAME, C, 1.4)}
  <g data-part="dialog">${solid(DIALOG, P, 1.4)}<path d="${TITLE}" fill="none" stroke="${C.shade}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    <g data-part="ok"><path d="${OK}" fill="${A.base}"/></g></g>
</svg>`,
  glyph: `
  <path fill-rule="evenodd" d="${RING}"/>
  <g data-part="dialog"><path d="${DIALOG}"/><path class="ko" d="${TITLE_F}"/>
    <g data-part="ok"><path class="ko" d="${OK}"/></g></g>`,
  line: `
  <path class="s" d="${FRAME}"/>
  <g data-part="dialog"><path class="s lt" d="${DIALOG}"/><path d="${TITLE}"/>
    <g data-part="ok"><path class="s ac" d="${OK}"/></g></g>`,
  parts: { dialog: null, ok: "dialog" },
  motion: [
    { verb: "pop", part: "dialog", scale: 0.3, sfx: "pop" },
    { verb: "pop", part: "ok", scale: 1.3, delay: 520, tone: "none", sfx: "none" },
  ],
  pen: { 0: [37.4, 7.4] },
};
