import { solid, gloss } from "./kit.js";
const C = { base: "#3D6BFF", shade: "#2449C9", light: "#DCE4FF", tyre: "#3A3F4B", red: "#FF4D5E", blue: "#7FC4FF", glow: "#FFF3C4" };
// Side view, facing right: a saloon car with a light bar on the roof (red half, blue half).
const BODY = "M4 27 A4 4 0 0 1 8 23 H11 L15.5 16 A3 3 0 0 1 18 14.6 H30 A3 3 0 0 1 32.5 15.9 L37.5 23 L41 23.8 A4 4 0 0 1 44 27.7 V32 A2 2 0 0 1 42 34 H6 A2 2 0 0 1 4 32 Z";
const WINDOW = "M17.5 22 L19.8 18.2 A1.5 1.5 0 0 1 21.1 17.5 H29.5 A1.5 1.5 0 0 1 30.7 18.1 L33.4 22 Z";
const BAR = "M18 14.6 V12.5 A2 2 0 0 1 20 10.5 H28 A2 2 0 0 1 30 12.5 V14.6 Z";
const WB = [13, 34], WF = [35, 34];
export default {
  name: "police-car", label: "Police car", group: "Vehicles", story: "Light bar flashes red and blue, siren wails", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <path d="M18 14.6 V12.5 A2 2 0 0 1 20 10.5 H24 V14.6 Z" fill="${C.red}"/><path d="M24 10.5 H28 A2 2 0 0 1 30 12.5 V14.6 H24 Z" fill="${C.blue}"/>
  <path data-part="barL" d="M18 14.6 V12.5 A2 2 0 0 1 20 10.5 H24 V14.6 Z" fill="${C.glow}" opacity="0"/>
  <path data-part="barR" d="M24 10.5 H28 A2 2 0 0 1 30 12.5 V14.6 H24 Z" fill="${C.glow}" opacity="0"/>
  ${solid(BODY, C, 1.5)}
  <path d="${WINDOW}" fill="${C.light}"/>
  <rect class="dt" x="25" y="17.5" width="1.8" height="4.5" fill="${C.base}"/>
  <rect class="dt" x="12" y="25.5" width="26" height="3" rx="1.2" fill="${C.light}"/>
  <rect class="dt" x="40" y="25.6" width="3.2" height="2.8" rx="1.1" fill="#FFE6A3"/>
  ${gloss(7, 25, 4)}
  <g data-part="wheelB"><circle cx="13" cy="34" r="4.5" fill="${C.tyre}"/><circle cx="13" cy="34" r="1.8" fill="${C.light}"/><circle cx="13" cy="31.2" r="1" fill="${C.light}"/></g>
  <g data-part="wheelF"><circle cx="35" cy="34" r="4.5" fill="${C.tyre}"/><circle cx="35" cy="34" r="1.8" fill="${C.light}"/><circle cx="35" cy="31.2" r="1" fill="${C.light}"/></g>
</svg>`,
  glyph: `
  <path d="${BAR}"/>
  <rect data-part="barL" class="lit" x="19.8" y="12" width="3.4" height="1.6" rx=".8" opacity="0"/>
  <rect data-part="barR" class="lit" x="24.8" y="12" width="3.4" height="1.6" rx=".8" opacity="0"/>
  <path class="gap" d="${BODY}"/><path d="${BODY}"/><path class="ko" d="${WINDOW}"/>
  <rect class="dt" x="25" y="17" width="1.8" height="5.5"/>
  <rect class="ko dt" x="12" y="25.5" width="26" height="3" rx="1.2"/>
  <g data-part="wheelB"><circle class="gap" cx="13" cy="34" r="4.5"/><circle cx="13" cy="34" r="4.5"/><circle class="ko" cx="13" cy="32.6" r="1.3"/></g>
  <g data-part="wheelF"><circle class="gap" cx="35" cy="34" r="4.5"/><circle cx="35" cy="34" r="4.5"/><circle class="ko" cx="35" cy="32.6" r="1.3"/></g>`,
  line: `
  <path class="s" d="${BAR}"/>
  <path data-part="barL" class="lit" d="M18 14.6 V12.5 A2 2 0 0 1 20 10.5 H24 V14.6 Z" opacity="0"/>
  <path data-part="barR" class="lit" d="M24 10.5 H28 A2 2 0 0 1 30 12.5 V14.6 H24 Z" opacity="0"/>
  <path class="s" d="${BODY}"/><path class="s lt" d="${WINDOW}"/>
  <g data-part="wheelB"><circle class="s" cx="13" cy="34" r="4"/><circle class="dot" cx="13" cy="32" r="1"/></g>
  <g data-part="wheelF"><circle class="s" cx="35" cy="34" r="4"/><circle class="dot" cx="35" cy="32" r="1"/></g>`,
  parts: { barL: null, barR: null, wheelB: null, wheelF: null },
  motion: [
    { verb: "light", sfx: "siren", glow: "barL", blink: 2, hold: 120, tone: "none" },
    { verb: "light", glow: "barR", blink: 2, hold: 120, tone: "none", delay: 220 },
    { verb: "spin", part: "wheelB", pivot: WB, turns: 2, duration: 1000, sound: "none" },
    { verb: "spin", part: "wheelF", pivot: WF, turns: 2, duration: 1000, sound: "none" },
  ],
  pen: { 0: "M19.3 12.55 L28.7 12.55", 3: [46.4, 7.2], 4: "M18.8 19.75 L32.1 19.75" },
};
