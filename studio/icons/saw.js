import { solid, gloss } from "./kit.js";
const C = { base: "#22B07D", shade: "#178A60", light: "#D4F5E8" };
const STEEL = { base: "#B4C3D8", shade: "#8798B0" };
const WOOD = { base: "#F2C27A", shade: "#C9944A" };
// Hand saw: tapered blade with its teeth as the zigzag bottom edge, closed grip on the right.
// The teeth bite into the top edge of a plank; the plank ends left of the grip, so the grip clears it on the stroke.
let teeth = "";
for (let x = 6; x < 31; x += 5) teeth += ` L${x + 2.5} 31.5 L${x + 5} 28`;
const BLADE = `M34 11 L8 17.6 Q6 18.2 6 20.4 V28${teeth} H34 Z`;
const GRIP = "M30 11.5 A4 4 0 0 1 34 7.5 H40 A4 4 0 0 1 44 11.5 V26 A4 4 0 0 1 40 30 H35 A5 5 0 0 1 30 25 Z";
const HOLE = "M34 16 A3 3 0 0 1 40 16 V21.5 A3 3 0 0 1 34 21.5 Z";
const PLANK = "M4 30 H25 V39.5 A2.5 2.5 0 0 1 22.5 42 H6.5 A2.5 2.5 0 0 1 4 39.5 Z";
export default {
  name: "saw", label: "Saw", group: "Tools", story: "Saw strokes twice, rasping through wood", color: C.base, accent: STEEL.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(PLANK, WOOD, 1.2)}<rect class="dt" x="8" y="36" width="12" height="1.4" rx=".7" fill="${WOOD.shade}"/>
  <g data-part="saw">${solid(BLADE, STEEL, 0)}
    <circle class="dt" cx="11" cy="21.5" r="1.2" fill="${STEEL.shade}"/>
    ${solid(GRIP, C, 1.2)}<path d="${HOLE}" fill="${C.light}"/></g>
</svg>`,
  glyph: `
  <path d="${PLANK}"/>
  <g data-part="saw"><path class="gap" d="${BLADE}"/><path d="${BLADE}"/><path class="gap" d="${GRIP}"/><path d="${GRIP}"/><path class="ko" d="${HOLE}"/></g>`,
  line: `
  <path class="s lt" d="${PLANK}"/>
  <g data-part="saw"><path class="s ac" d="${BLADE}"/><path class="s" d="${GRIP}"/><path class="s lt" d="${HOLE}"/></g>`,
  parts: { saw: null },
  motion: [
    // One stroke = open with a lift: pushed 5 left by 240 ms, back home at 360 ms. Two strokes, each rasps (~0.55 s).
    { verb: "open", part: "saw", hinge: [38, 21], angle: -2, lift: [-5, 0], hold: 0, sfx: "rasp" },
    { verb: "open", part: "saw", hinge: [38, 21], angle: -2, lift: [-5, 0], hold: 0, sfx: "rasp", delay: 420 },
  ],
  pen: { 1: [11.6, 7.1], 2: [20, 6.2] },
};
