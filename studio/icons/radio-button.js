import { solid } from "./kit.js";
const C = { base: "#4C7DFF", shade: "#3a5fc2" };
const P = { base: "#FFF6DF", shade: "#E3D3AA" };
const RIM = "M6 24 A18 18 0 1 1 42 24 A18 18 0 1 1 6 24 Z";
const DOT = "M16 24 A8 8 0 1 1 32 24 A8 8 0 1 1 16 24 Z";
export default {
  name: "radio-button", label: "Radio button", group: "Form controls", story: "Dot shrinks and springs back in", color: C.base,
  body: "ui", size: 0.45,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="rim">${solid(RIM, C, 1.4)}
    <g data-part="dot"><path d="${DOT}" fill="${P.base}"/></g></g>
</svg>`,
  glyph: `
  <g data-part="rim"><path d="${RIM}"/>
    <g data-part="dot"><path class="ko" d="${DOT}"/></g></g>`,
  line: `
  <g data-part="rim"><path class="s" d="${RIM}"/>
    <g data-part="dot"><path class="s lt" d="${DOT}"/></g></g>`,
  parts: { rim: null, dot: "rim" },
  motion: [
    { verb: "press", part: "rim", depth: 1.4, sfx: "ping" },
    { verb: "pop", part: "dot", scale: 0.15, delay: 60, sfx: "none" },
  ],
  pen: { 0: [41.6, 7.4] },
};
