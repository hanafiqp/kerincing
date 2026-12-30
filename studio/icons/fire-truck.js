import { solid, gloss } from "./kit.js";
const C = { base: "#EF4444", shade: "#C02626", light: "#FFDADA", tyre: "#3A3F4B", ladder: "#C7CDD8", lamp: "#5BA8FF", glow: "#BFE0FF" };
// Side view, facing right: long body with the cab in front, a ladder lying on the roof,
// hinged on a turntable at the back, and a beacon on the cab.
const BODY = "M4 22 A2 2 0 0 1 6 20 H32 V17 A2 2 0 0 1 34 15 H38.5 A2.5 2.5 0 0 1 40.8 16.6 L43.6 24 A3 3 0 0 1 44 25.5 V32 A2 2 0 0 1 42 34 H6 A2 2 0 0 1 4 32 Z";
const WINDOW = "M34.5 18 H38 A1.2 1.2 0 0 1 39.1 18.7 L41.4 24 H34.5 Z";
const LADDER = "M7.5 15.5 H29 A2 2 0 0 1 31 17.5 V17.5 A2 2 0 0 1 29 19.5 H7.5 A2 2 0 0 1 5.5 17.5 A2 2 0 0 1 7.5 15.5 Z";
const BEACON = "M35 15 V13.5 A2 2 0 0 1 37 11.5 H38 A2 2 0 0 1 40 13.5 V15 Z";
const HINGE = [8, 17.5];
export default {
  name: "fire-truck", label: "Fire truck", group: "Vehicles", story: "Siren wails, ladder swings up and back", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <path d="${BEACON}" fill="${C.lamp}"/>
  <path data-part="beam" d="${BEACON}" fill="${C.glow}" opacity="0"/>
  ${solid(BODY, C, 1.5)}
  <path d="${WINDOW}" fill="${C.light}"/>
  <rect class="dt" x="8" y="23" width="9" height="6" rx="1.2" fill="${C.shade}"/><rect class="dt" x="19.5" y="23" width="9" height="6" rx="1.2" fill="${C.shade}"/>
  <rect class="dt" x="41.5" y="27" width="2.5" height="2.6" rx="1" fill="#FFE6A3"/>
  <g data-part="ladder"><path d="${LADDER}" fill="${C.ladder}"/>
    ${[11, 16, 21, 26].map((x) => `<rect class="dt" x="${x}" y="15.5" width="1.6" height="4" fill="#8A93A6"/>`).join("")}</g>
  <circle cx="8" cy="18.5" r="2.6" fill="${C.shade}"/>
  <circle cx="12" cy="34" r="4.5" fill="${C.tyre}"/><circle cx="12" cy="34" r="1.8" fill="${C.light}"/>
  <circle cx="36" cy="34" r="4.5" fill="${C.tyre}"/><circle cx="36" cy="34" r="1.8" fill="${C.light}"/>
</svg>`,
  glyph: `
  <path d="${BEACON}"/>
  <path data-part="beam" class="lit" d="M36.5 14 V13.6 A1 1 0 0 1 37.5 12.9 A1 1 0 0 1 38.5 13.6 V14 Z" opacity="0"/>
  <path class="gap" d="${BODY}"/><path d="${BODY}"/><path class="ko" d="${WINDOW}"/>
  <rect class="ko dt" x="8" y="23" width="9" height="6" rx="1.2"/><rect class="ko dt" x="19.5" y="23" width="9" height="6" rx="1.2"/>
  <g data-part="ladder"><path class="gap" d="${LADDER}"/><path d="${LADDER}"/>
    ${[11, 16, 21, 26].map((x) => `<rect class="ko dt" x="${x}" y="17" width="1.6" height="1.2"/>`).join("")}</g>
  <circle class="gap" cx="12" cy="34" r="4.5"/><circle cx="12" cy="34" r="4.5"/><circle class="ko" cx="12" cy="34" r="1.6"/>
  <circle class="gap" cx="36" cy="34" r="4.5"/><circle cx="36" cy="34" r="4.5"/><circle class="ko" cx="36" cy="34" r="1.6"/>`,
  line: `
  <path class="s" d="${BEACON}"/>
  <path data-part="beam" class="lit" d="${BEACON}" opacity="0"/>
  <path class="s" d="${BODY}"/><path class="s lt" d="${WINDOW}"/>
  <g data-part="ladder"><path class="s lt" d="${LADDER}"/></g>
  <circle class="s" cx="12" cy="34" r="4"/><circle class="s" cx="36" cy="34" r="4"/>`,
  parts: { beam: null, ladder: null },
  motion: [
    { verb: "light", glow: "beam", blink: 3, hold: 300, tone: "none" },
    { verb: "open", sfx: "siren", part: "ladder", hinge: HINGE, angle: -28, hold: 650, material: "hard" },
  ],
  pen: { 2: [102.8, 7.4], 4: "M29.7 17.5 L6.8 17.5" },
};
