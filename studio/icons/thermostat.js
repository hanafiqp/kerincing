import { solid, gloss } from "./kit.js";
const C = { base: "#6C7BFF", shade: "#4B58D6", light: "#E4E8FF", face: "#FFF8EC", flame: "#FF7A3D", glow: "#FFD25A" };
// A round wall thermostat: the outer ring turns (its grip mark shows it), the face warms up.
const FACE = "M24 13 A11 11 0 1 1 23.99 13 Z";
const FLAME = "M24 17.5 C27.5 21 29 23.5 29 26.5 A5 5 0 0 1 19 26.5 C19 24.5 20 23 21.5 21.5 C21.6 23.3 22.4 24.3 23.5 24.6 C23 22 23.2 19.8 24 17.5 Z";
export default {
  name: "thermostat", label: "Thermostat", group: "Hotel room", story: "Dial clicks round, it warms up", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="dial">${solid("M24 6 A18 18 0 1 1 23.99 6 Z", C, 1.6)}
    <circle cx="24" cy="9.6" r="1.8" fill="${C.light}"/></g>
  <path d="${FACE}" fill="${C.face}"/>
  <path data-part="warm" d="${FACE}" fill="${C.glow}" opacity="0"/>
  <path d="${FLAME}" fill="${C.flame}"/>
  ${gloss(17, 9.5, 5)}
</svg>`,
  glyph: `
  <g data-part="dial"><path d="M24 6 A18 18 0 1 1 23.99 6 Z"/><circle class="ko" cx="24" cy="9.6" r="1.8"/></g>
  <path class="ko" d="${FACE}"/>
  <g data-part="warm" opacity="0"><path class="t2" d="M24 15.5 A8.5 8.5 0 1 1 23.99 15.5 Z"/></g>
  <path d="${FLAME}"/>`,
  line: `
  <g data-part="dial"><path class="s" d="M24 6 A18 18 0 1 1 23.99 6 Z"/><circle class="dot" cx="24" cy="9.6" r="1.6"/></g>
  <path class="s lt" d="${FACE}"/>
  <g data-part="warm" opacity="0"><path class="lit" d="M24 14.2 A9.8 9.8 0 1 1 23.99 14.2 Z"/></g>
  <path class="s" d="${FLAME}"/>`,
  parts: { dial: null, warm: null },
  motion: [
    { verb: "spin", part: "dial", pivot: [24, 24], style: "tick", step: 30, steps: 3 },
    { verb: "light", glow: "warm", delay: 650, hold: 450, sfx: "beep" },
  ],
  pen: { 0: [13.4, 7.4] },
};
