import { solid, gloss } from "./kit.js";
const C = { base: "#3D8BFF", shade: "#2166D9", light: "#DCEBFF", dim: "#9CC2FF" };
// Rounded speech bubble with a short tail at the bottom left.
const BUBBLE = "M15 5 H33 A10 10 0 0 1 43 15 V24 A10 10 0 0 1 33 34 H21 L13.6 41 A1.5 1.5 0 0 1 11.1 39.8 L11.6 33.2 A10 10 0 0 1 5 24 V15 A10 10 0 0 1 15 5 Z";
// Typing dots, lit one after another.
const DOTS = [["d1", 15], ["d2", 24], ["d3", 33]];
const Y = 19.5;
export default {
  name: "chat-bubble", label: "Chat", group: "Interface", story: "Bubble pops, dots type along", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="bubble">${solid(BUBBLE, C, 1.8)}
    ${gloss(12, 8.5, 8)}
    ${DOTS.map(([n, x]) => `<circle cx="${x}" cy="${Y}" r="3" fill="${C.dim}"/><circle data-part="${n}" cx="${x}" cy="${Y}" r="3.2" fill="#fff" opacity="0"/>`).join("")}</g>
</svg>`,
  glyph: `
  <g data-part="bubble"><path d="${BUBBLE}"/>
    ${DOTS.map(([n, x]) => `<circle class="ko" cx="${x}" cy="${Y}" r="2.6"/><circle data-part="${n}" class="ko" cx="${x}" cy="${Y}" r="3.6" opacity="0"/>`).join("")}</g>`,
  line: `
  <g data-part="bubble"><path class="s" d="${BUBBLE}"/>
    ${DOTS.map(([n, x]) => `<circle class="dot" cx="${x}" cy="${Y}" r="1"/><circle data-part="${n}" class="lit" cx="${x}" cy="${Y}" r="2.8" opacity="0"/>`).join("")}</g>`,
  parts: { bubble: null, d1: "bubble", d2: "bubble", d3: "bubble" },
  motion: [
    { verb: "pop", part: "bubble", scale: 1.12, origin: "20% 100%" },
    { verb: "light", sequence: ["d1", "d2", "d3"], fill: true, hold: 300, tone: "none", delay: 180 },
  ],
  pen: { 0: [32, 7.4] },
};
