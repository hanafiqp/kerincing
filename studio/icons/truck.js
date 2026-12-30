import { solid, gloss } from "./kit.js";
const C = { base: "#FF8A3D", shade: "#D9661C", light: "#FFE6D3", tyre: "#3A3F4B", lamp: "#FFF3C4", glow: "#FFD23F" };
// Box truck, side view, facing right: tall cargo box and a separate cab on one chassis.
const BODY = "M4 10 A2 2 0 0 1 6 8 H25 A2 2 0 0 1 27 10 V27 H30 V17 A2 2 0 0 1 32 15 H37.5 A2.5 2.5 0 0 1 39.8 16.6 L43.6 25 A3 3 0 0 1 44 26.5 V31 A2 2 0 0 1 42 33 H6 A2 2 0 0 1 4 31 Z";
const WINDOW = "M32.5 18 H37 A1.2 1.2 0 0 1 38.1 18.7 L40.8 24.5 H32.5 Z";
const WB = [13, 33], WF = [36, 33];
export default {
  name: "truck", label: "Truck", group: "Vehicles", story: "Engine rumbles, wheels roll, horn honks", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(BODY, C, 1.5)}
  <path d="${WINDOW}" fill="${C.light}"/>
  <rect class="dt" x="8" y="12" width="15" height="2" rx="1" fill="${C.light}"/>
  <rect class="dt" x="8" y="16" width="10" height="2" rx="1" fill="${C.light}" opacity=".7"/>
  <rect class="dt" x="4" y="27.5" width="23" height="1.6" fill="${C.shade}"/>
  ${gloss(7, 9.8, 8)}
  <rect x="41" y="27" width="3" height="2.6" rx="1" fill="${C.lamp}"/>
  <rect data-part="lamp" x="41" y="27" width="3" height="2.6" rx="1" fill="${C.glow}" opacity="0"/>
  <g data-part="wheelB"><circle cx="13" cy="33" r="5" fill="${C.tyre}"/><circle cx="13" cy="33" r="2" fill="${C.light}"/><circle cx="13" cy="30.2" r="1" fill="${C.light}"/></g>
  <g data-part="wheelF"><circle cx="36" cy="33" r="5" fill="${C.tyre}"/><circle cx="36" cy="33" r="2" fill="${C.light}"/><circle cx="36" cy="30.2" r="1" fill="${C.light}"/></g>
</svg>`,
  glyph: `
  <path d="${BODY}"/><path class="ko" d="${WINDOW}"/>
  <rect class="ko dt" x="8" y="12" width="15" height="2.2" rx="1.1"/>
  <rect class="ko" x="40.5" y="26.5" width="3" height="3" rx="1.2"/>
  <rect data-part="lamp" x="41" y="27.2" width="2" height="1.6" rx=".8" opacity="0"/>
  <g data-part="wheelB"><circle class="gap" cx="13" cy="33" r="5"/><circle cx="13" cy="33" r="5"/><circle class="ko" cx="13" cy="31.6" r="1.4"/></g>
  <g data-part="wheelF"><circle class="gap" cx="36" cy="33" r="5"/><circle cx="36" cy="33" r="5"/><circle class="ko" cx="36" cy="31.6" r="1.4"/></g>`,
  line: `
  <path class="s" d="${BODY}"/><path class="s lt" d="${WINDOW}"/>
  <circle class="dot" cx="42" cy="28.3" r="1"/>
  <circle data-part="lamp" class="lit" cx="42" cy="28.3" r="2.2" opacity="0"/>
  <g data-part="wheelB"><circle class="s" cx="13" cy="33" r="4.5"/><circle class="dot" cx="13" cy="31" r="1"/></g>
  <g data-part="wheelF"><circle class="s" cx="36" cy="33" r="4.5"/><circle class="dot" cx="36" cy="31" r="1"/></g>`,
  parts: { lamp: null, wheelB: null, wheelF: null },
  motion: [
    { verb: "spin", sfx: "engine", part: "wheelB", pivot: WB, turns: 2, duration: 1000, sound: "none" },
    { verb: "spin", part: "wheelF", pivot: WF, turns: 2, duration: 1000, sound: "none" },
    { verb: "light", sfx: "horn", glow: "lamp", blink: 1, hold: 250, tone: "none", delay: 1050 },
  ],
  pen: { 0: [12.8, 7.4] },
};
