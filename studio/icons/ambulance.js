import { solid, gloss } from "./kit.js";
const C = { base: "#FF5D73", shade: "#D93A52", light: "#FFE1E6", tyre: "#3A3F4B", lamp: "#5BA8FF", glow: "#BFE0FF" };
// Side view, facing right: tall patient box behind a lower cab with a sloped windscreen. Beacon on the roof.
const BODY = "M4 12 A3 3 0 0 1 7 9 H28 A3 3 0 0 1 31 12 V16 H36.3 A2.5 2.5 0 0 1 38.4 17.1 L43.2 24.6 A3 3 0 0 1 44 26.6 V31 A2 2 0 0 1 42 33 H6 A2 2 0 0 1 4 31 Z";
const WINDOW = "M32.5 19 H36 A1.5 1.5 0 0 1 37.3 19.7 L40.4 24.5 H32.5 Z";
const CROSS = "M15.2 14 H18.8 V18.2 H23 V21.8 H18.8 V26 H15.2 V21.8 H11 V18.2 H15.2 Z";
const BEACON = "M14.5 9.5 V7 A2.5 2.5 0 0 1 17 4.5 H20 A2.5 2.5 0 0 1 22.5 7 V9.5 Z";
const WB = [12, 33], WF = [35, 33];
const wheel = ([cx, cy]) => `<circle cx="${cx}" cy="${cy}" r="4.5" fill="${C.tyre}"/><circle cx="${cx}" cy="${cy}" r="1.8" fill="${C.light}"/>`;
export default {
  name: "ambulance", label: "Ambulance", group: "Vehicles", story: "Beacon flashes, siren wails", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <path d="${BEACON}" fill="${C.lamp}"/>
  <path data-part="beam" d="${BEACON}" fill="${C.glow}" opacity="0"/>
  ${solid(BODY, C, 1.5)}
  <path d="${WINDOW}" fill="${C.light}"/>
  <path d="${CROSS}" fill="#fff"/>
  <rect class="dt" x="4" y="27" width="27" height="1.8" fill="${C.shade}"/>
  <rect class="dt" x="41.5" y="27" width="2.5" height="2.6" rx="1" fill="#FFE6A3"/>
  ${gloss(25, 11.5, 3)}
  ${wheel(WB)}${wheel(WF)}
</svg>`,
  glyph: `
  <path d="${BEACON}"/>
  <path class="gap" d="${BODY}"/><path d="${BODY}"/>
  <path class="ko" d="${WINDOW}"/><path class="ko" d="${CROSS}"/>
  <path data-part="beam" class="lit" d="M16.5 8 V7.2 A1 1 0 0 1 17.5 6.2 H19.5 A1 1 0 0 1 20.5 7.2 V8 Z" opacity="0"/>
  <circle class="gap" cx="12" cy="33" r="4.5"/><circle cx="12" cy="33" r="4.5"/><circle class="ko" cx="12" cy="33" r="1.6"/>
  <circle class="gap" cx="35" cy="33" r="4.5"/><circle cx="35" cy="33" r="4.5"/><circle class="ko" cx="35" cy="33" r="1.6"/>`,
  line: `
  <path class="s" d="${BEACON}"/>
  <path data-part="beam" class="lit" d="${BEACON}" opacity="0"/>
  <path class="s" d="${BODY}"/>
  <path class="s lt" d="${WINDOW}"/><path class="s lt" d="${CROSS}"/>
  <circle class="s" cx="12" cy="33" r="4"/><circle class="s" cx="35" cy="33" r="4"/>`,
  parts: { beam: null },
  motion: [{ verb: "light", sfx: "siren", glow: "beam", blink: 3, hold: 300, tone: "none" }],
  pen: { 2: [110, 7.4], 4: "M12.3 20 L22.1 20 M17 15.3 L17 25.1 M17 14.9 L17 24.7 M21.7 20 L11.9 20" },
};
