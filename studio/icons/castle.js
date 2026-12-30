import { solid, gloss } from "./kit.js";
const C = { base: "#5DB2F2", shade: "#3A8BD0", light: "#E2F2FF", flag: "#FF5A5F", flagShade: "#D23B44", door: "#FF5A5F", inside: "#FFF4D6" };
// Two round-topped towers with two merlons each, a crenellated wall between, an arched gate with two doors,
// and a pennant on a pole above the wall.
const tower = (x) => `M${x} 42 V10 A1 1 0 0 1 ${x + 1} 9 H${x + 2.5} A1 1 0 0 1 ${x + 3.5} 10 V12 H${x + 6.5} V10 A1 1 0 0 1 ${x + 7.5} 9 H${x + 9} A1 1 0 0 1 ${x + 10} 10 V42 Z`;
const TL = tower(4), TR = tower(34);
const WALL = "M13 42 V21 A1 1 0 0 1 14 20 H18 V23 H21 V20 H27 V23 H30 V20 H34 A1 1 0 0 1 35 21 V42 Z";
const OPEN = "M19 42 V32 A5 5 0 0 1 29 32 V42 Z";
const DOOR_L = "M19 42 V32 A5 5 0 0 1 24 27 V42 Z";
const DOOR_R = "M24 27 A5 5 0 0 1 29 32 V42 H24 Z";
const FLAG = "M25 5.5 L32.5 8.2 A0.8 0.8 0 0 1 32.5 9.8 L25 12.5 Z";
const POLE = `x="23.2" y="4.5" width="1.8" height="16" rx=".9"`;
export default {
  name: "castle", label: "Castle", group: "Maps & places", story: "Gate doors swing open, pennant flutters", color: C.base, accent: C.flag,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <rect ${POLE} fill="${C.shade}"/>
  <g data-part="flag"><path d="${FLAG}" fill="${C.flag}"/></g>
  ${solid(WALL, C, 1.4)}
  ${solid(TL, C, 1.4)}${solid(TR, C, 1.4)}
  <rect class="dt" x="8" y="17" width="2" height="6" rx="1" fill="${C.shade}"/><rect class="dt" x="38" y="17" width="2" height="6" rx="1" fill="${C.shade}"/>
  <path d="${OPEN}" fill="${C.inside}"/>
  <g data-part="doorL"><path d="${DOOR_L}" fill="${C.door}"/><rect class="dt" x="21" y="33" width="1.6" height="6" rx=".8" fill="${C.flagShade}"/></g>
  <g data-part="doorR"><path d="${DOOR_R}" fill="${C.flagShade}"/><rect class="dt" x="25.4" y="33" width="1.6" height="6" rx=".8" fill="${C.door}"/></g>
  ${gloss(5.5, 14, 4)}${gloss(35.5, 14, 4)}
</svg>`,
  glyph: `
  <rect ${POLE}/>
  <g data-part="flag"><path d="${FLAG}"/></g>
  <path d="${WALL}"/>
  <path class="gap" d="${TL}"/><path d="${TL}"/><path class="gap" d="${TR}"/><path d="${TR}"/>
  <rect class="ko" x="7.8" y="17" width="2.4" height="6" rx="1.2"/><rect class="ko" x="37.8" y="17" width="2.4" height="6" rx="1.2"/>
  <path class="ko" d="${OPEN}"/>
  <g data-part="doorL"><path d="M20.5 42 V32.5 A3.6 3.6 0 0 1 23.2 29 V42 Z"/></g>
  <g data-part="doorR"><path d="M24.8 29 A3.6 3.6 0 0 1 27.5 32.5 V42 H24.8 Z"/></g>`,
  line: `
  <path d="M24 20 V4.5"/>
  <g data-part="flag"><path class="s ac" d="${FLAG}"/></g>
  <path class="s" d="${WALL}"/>
  <path class="s" d="${TL}"/><path class="s" d="${TR}"/>
  <path class="s lt" d="${OPEN}"/>
  <g data-part="doorL"><path class="s ac" d="${DOOR_L}"/></g>
  <g data-part="doorR"><path class="s ac" d="${DOOR_R}"/></g>`,
  parts: { flag: null, doorL: null, doorR: null },
  motion: [
    { verb: "open", part: "doorL", hinge: [19, 36], mode: "fold", axis: "x", fold: 0.2, hold: 500, material: "hard", sfx: "squeak" },
    { verb: "open", part: "doorR", hinge: [29, 36], mode: "fold", axis: "x", fold: 0.2, hold: 500, material: "hard", sfx: "none" },
    { verb: "ring", part: "flag", pivot: [24.5, 9], style: "rattle", amp: 10, cycles: 4, tone: "none" },
  ],
  pen: { 3: [20.6, 6.5], 4: [53, 6.5], 6: "M21.5 40.71 L21.54 32.21 Q21.54 31.57 21.81 30.98 Q22.08 30.39 22.61 30.02 L23.9 29.12" },
};
