import { solid, gloss } from "./kit.js";
const C = { base: "#EF4444", shade: "#C02626", light: "#FFE1DC", bell: "#FFC94D", bellShade: "#D99A1A", door: "#F87171", glow: "#FFD84D" };
// Gabled fire station: the alarm bell rattles in the round gable window, then the big garage door rolls up.
const BODY = "M7.6 19.1 L22.4 9.6 A3 3 0 0 1 25.6 9.6 L40.4 19.1 A3 3 0 0 1 42 21.7 V44 H6 V21.7 A3 3 0 0 1 7.6 19.1 Z";
const ROUND = `cx="24" cy="18.5" r="5"`;
const BELL = "M21.3 20.6 V18.6 A2.7 2.7 0 0 1 26.7 18.6 V20.6 L27.5 21.6 H20.5 Z";
const BAY = `x="12" y="27" width="24" height="17" rx="2"`;
const DOOR = "M14 27 H34 A2 2 0 0 1 36 29 V44 H12 V29 A2 2 0 0 1 14 27 Z";
export default {
  name: "fire-station", label: "Fire station", group: "Buildings", story: "Alarm bell rattles, garage door rolls up", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(BODY, C, 1.4)}
  <circle ${ROUND} fill="${C.light}"/>
  <g data-part="bell"><path d="${BELL}" fill="${C.bell}" stroke="${C.bellShade}" stroke-width=".8" stroke-linejoin="round"/></g>
  <rect ${BAY} fill="${C.light}"/>
  <rect data-part="bay" ${BAY} fill="${C.glow}" opacity="0"/>
  <g data-part="door"><path d="${DOOR}" fill="${C.door}"/>
    <path class="dt" d="M12 32.5 H36 M12 38 H36" stroke="${C.shade}" stroke-width="1.6"/></g>
  ${gloss(9, 21.6, 5)}
</svg>`,
  glyph: `
  <path d="${BODY}"/><circle class="ko" ${ROUND}/>
  <g data-part="bell"><path d="${BELL}"/></g>
  <rect class="ko" ${BAY}/>
  <rect data-part="bay" x="15" y="30" width="18" height="11" rx="2" opacity="0"/>
  <g data-part="door"><path class="gap" d="${DOOR}"/><path d="${DOOR}"/><path class="ko dt" d="M14 32.5 H34 V34 H14 Z M14 38 H34 V39.5 H14 Z"/></g>`,
  line: `
  <path class="s" d="${BODY}"/><circle class="s lt" ${ROUND}/>
  <g data-part="bell"><path class="s" d="${BELL}"/></g>
  <rect class="s lt" ${BAY}/>
  <rect data-part="bay" class="lit" x="13.5" y="28.5" width="21" height="14" rx="1.5" opacity="0"/>
  <g data-part="door"><path class="s" d="${DOOR}"/><path class="dt" d="M14 35.5 H34"/></g>`,
  parts: { bell: null, bay: null, door: null },
  motion: [
    { verb: "ring", part: "bell", pivot: [24, 15.6], style: "rattle", amp: 16, tone: "bell", pitch: 1480 },
    { verb: "open", part: "door", hinge: [24, 27], mode: "fold", axis: "y", fold: 0.12, hold: 650, material: "hard", delay: 300 },
    { verb: "light", glow: "bay", hold: 500, tone: "none", delay: 420 },
  ],
  pen: { 0: [29.6, 7.4] },
};
