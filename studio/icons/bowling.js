import { solid } from "./kit.js";
const C = { base: "#E0457B", shade: "#B42A5C", light: "#FFD9E6", pin: "#FFF8EC", pinShade: "#E3D3BF", stripe: "#FF4F5E" };
const disc = (cx, cy, r) => `M${cx - r} ${cy} A${r} ${r} 0 1 0 ${cx + r} ${cy} A${r} ${r} 0 1 0 ${cx - r} ${cy} Z`;
// A bowling ball rolling up to a single pin: round head, thin neck with a red stripe, fat belly.
const PIN = "M34 4.5 C36.6 4.5 38.2 6.6 38.2 9.3 C38.2 12.4 36 14 36 16.6 C36 19 41 23 41 30 C41 36 39 40 37.5 42.5 H30.5 C29 40 27 36 27 30 C27 23 32 19 32 16.6 C32 14 29.8 12.4 29.8 9.3 C29.8 6.6 31.4 4.5 34 4.5 Z";
const STRIPE = "M32 15.6 H36 C36 17.6 36.5 19.2 37.6 20.8 H30.4 C31.5 19.2 32 17.6 32 15.6 Z";
const BX = 14, BY = 34.5, BR = 9.5;
const BALL = disc(BX, BY, BR);
const HOLES = [[11.2, 29.6], [15, 28.4], [14.6, 32.6]];
export default {
  name: "bowling", label: "Bowling", group: "Sports", story: "Ball rolls in, the pin wobbles", color: C.base, accent: C.stripe,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="pin">${solid(PIN, { base: C.pin, shade: C.pinShade }, 1.2)}<path d="${STRIPE}" fill="${C.stripe}"/></g>
  <g data-part="ball">${solid(BALL, C, 1.5)}
    <g data-part="roll">${HOLES.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.5" fill="${C.shade}"/>`).join("")}</g>
    <path class="hl" d="M7 33 A7 7 0 0 1 9.5 28" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="2" stroke-linecap="round"/></g>
</svg>`,
  glyph: `
  <g data-part="pin"><path d="${PIN}"/><path class="ko" d="${STRIPE}"/></g>
  <g data-part="ball"><path d="${BALL}"/>
    <g data-part="roll">${HOLES.map(([x, y]) => `<circle class="ko" cx="${x}" cy="${y}" r="1.5"/>`).join("")}</g></g>`,
  line: `
  <g data-part="pin"><path class="s lt" d="${PIN}"/><path class="s ac" d="${STRIPE}"/></g>
  <g data-part="ball"><path class="s" d="${BALL}"/>
    <g data-part="roll">${HOLES.map(([x, y]) => `<circle class="dot" cx="${x}" cy="${y}" r="1.5"/>`).join("")}</g></g>`,
  parts: { pin: null, ball: null, roll: "ball" },
  motion: [
    { verb: "slide", part: "ball", by: [3.5, 0], hold: 120, material: "none" },
    { verb: "spin", part: "roll", pivot: [BX, BY], turns: 1, duration: 520, sound: "whoosh" },
    { verb: "ring", sfx: "chop", part: "pin", pivot: [34, 42.5], style: "swing", amp: 14, cycles: 2, tone: "none", delay: 260 },
  ],
  pen: { 0: [26.6, 6.6], 2: [30.8, 6.2] },
};
