import { solid } from "./kit.js";
const C = { base: "#A35CF0", shade: "#7c46b6" };
const A = { base: "#FFC933", shade: "#cca129" };
const P = { base: "#FFF6DF", shade: "#E3D3AA" };
const CARD = "M12 4 H36 A5 5 0 0 1 41 9 V39 A5 5 0 0 1 36 44 H12 A5 5 0 0 1 7 39 V9 A5 5 0 0 1 12 4 Z";
const F1 = "M15 10 H33 A2.5 2.5 0 0 1 35.5 12.5 V14.5 A2.5 2.5 0 0 1 33 17 H15 A2.5 2.5 0 0 1 12.5 14.5 V12.5 A2.5 2.5 0 0 1 15 10 Z";
const F2 = "M15 21 H33 A2.5 2.5 0 0 1 35.5 23.5 V25.5 A2.5 2.5 0 0 1 33 28 H15 A2.5 2.5 0 0 1 12.5 25.5 V23.5 A2.5 2.5 0 0 1 15 21 Z";
const SEND = "M25 32 H32 A3.5 3.5 0 0 1 35.5 35.5 V35.5 A3.5 3.5 0 0 1 32 39 H25 A3.5 3.5 0 0 1 21.5 35.5 V35.5 A3.5 3.5 0 0 1 25 32 Z";
export default {
  name: "form", label: "Form", group: "Form controls", story: "Fields fill in, then submit is pressed", color: C.base, accent: "#FFC933",
  body: "ui", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(CARD, C, 1.4)}
  <g data-part="f1"><path d="${F1}" fill="${P.base}"/></g>
  <g data-part="f2"><path d="${F2}" fill="${P.base}"/></g>
  <g data-part="send"><path d="${SEND}" fill="${A.base}"/></g>
</svg>`,
  glyph: `
  <path d="${CARD}"/>
  <g data-part="f1"><path class="ko" d="${F1}"/></g>
  <g data-part="f2"><path class="ko" d="${F2}"/></g>
  <g data-part="send"><path class="ko" d="${SEND}"/></g>`,
  line: `
  <path class="s" d="${CARD}"/>
  <g data-part="f1"><path class="s lt" d="${F1}"/></g>
  <g data-part="f2"><path class="s lt" d="${F2}"/></g>
  <g data-part="send"><path class="s ac" d="${SEND}"/></g>`,
  parts: { f1: null, f2: null, send: null },
  motion: [
    { verb: "open", part: "f1", hinge: [12.5, 13.5], mode: "fold", axis: "x", fold: 0.1, hold: 0, sfx: "typing" },
    { verb: "open", part: "f2", hinge: [12.5, 24.5], mode: "fold", axis: "x", fold: 0.1, hold: 160, sfx: "none" },
    { verb: "press", part: "send", depth: 1.5, delay: 860, sfx: "success" },
  ],
  pen: { 0: [33.2, 7.4], 1: "M13.8 13.5 L34.2 13.5", 2: "M13.8 24.5 L34.2 24.5", 3: "M34.2 35.5 L22.8 35.5" },
};
