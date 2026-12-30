import { solid, gloss } from "./kit.js";
const C = { base: "#E8384F", shade: "#B91F35", light: "#FFDCE1" };
const WOOD = { base: "#F2B866", shade: "#C98C3A" };
// Plunger: a wooden stick in a red rubber cup with a flat rim.
// It pushes down, the cup squashes, and it pops free with a splash of drops.
const STICK = "M21.5 6.5 A2.5 2.5 0 0 1 26.5 6.5 V27 H21.5 Z";
const CUP = "M9 37.5 C9 30 15 25 24 25 C33 25 39 30 39 37.5 Z";
const RIM = "M8.5 37 H39.5 A2 2 0 0 1 39.5 41 H8.5 A2 2 0 0 1 8.5 37 Z";
const DROPS = "M5 31 Q7 34 7 35.5 A2 2 0 0 1 3 35.5 Q3 34 5 31 Z M43 31 Q45 34 45 35.5 A2 2 0 0 1 41 35.5 Q41 34 43 31 Z";
export default {
  name: "plunger", label: "Plunger", group: "Tools", story: "Plunger squishes down, pops free", color: C.base, accent: WOOD.base, glowColor: "#8FD8FF",
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <path data-part="drops" d="${DROPS}" fill="#8FD8FF" opacity="0"/>
  <g data-part="plunger">${solid(STICK, WOOD, 0)}<rect class="hl" x="22.6" y="7" width="1.5" height="16" rx=".75" fill="#fff" opacity=".4"/>
    <g data-part="cup">${solid(CUP, C, 0)}${solid(RIM, C, 1.2)}
      <path class="hl" d="M14 33 C14.5 30.5 16.5 28.5 19 27.5" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width="2" stroke-linecap="round"/></g></g>
</svg>`,
  glyph: `
  <path data-part="drops" d="${DROPS}" opacity="0"/>
  <g data-part="plunger"><path d="${STICK}"/>
    <g data-part="cup"><path class="gap" d="${CUP}"/><path d="${CUP}"/><path class="gap" d="${RIM}"/><path d="${RIM}"/></g></g>`,
  line: `
  <path data-part="drops" class="lit" d="${DROPS}" opacity="0"/>
  <g data-part="plunger"><path class="s ac" d="${STICK}"/>
    <g data-part="cup"><path class="s" d="${CUP}"/><path class="s" d="${RIM}"/></g></g>`,
  parts: { drops: null, plunger: null, cup: "plunger" },
  motion: [
    // Pushed down 3 units (bottoms out at 70 ms, squish lands at 50 ms), held, released at 320 ms.
    { verb: "press", part: "plunger", depth: 3, hold: 250, squash: "cup", sfx: "squish", sfxAt: 50 },
    // As it lets go (320 ms) a suction pop and two drops splash out.
    { verb: "light", glow: "drops", delay: 320, hold: 250, tone: "none", sfx: "pop" },
  ],
  pen: { 1: "M24 5.3 L24 25.7", 2: [30.2, 5.7], 3: "M40.19 39 L7.81 39" },
};
