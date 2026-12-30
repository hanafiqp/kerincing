import { solid, gloss } from "./kit.js";
const C = { base: "#22C1AE", shade: "#14917F", light: "#D7F7F2", digit: "#123F4A", glow: "#FFE27A" };
// A backlit room-number plate on the door: "101", digits drawn as shapes (no text).
const PLATE = "M10 12 H38 A4 4 0 0 1 42 16 V32 A4 4 0 0 1 38 36 H10 A4 4 0 0 1 6 32 V16 A4 4 0 0 1 10 12 Z";
const PANEL = "M11.5 15.5 H36.5 A1.5 1.5 0 0 1 38 17 V31 A1.5 1.5 0 0 1 36.5 32.5 H11.5 A1.5 1.5 0 0 1 10 31 V17 A1.5 1.5 0 0 1 11.5 15.5 Z";
const one = (x) => `M${x - 2.2} 19.8 L${x} 17.8 H${x + 3} V30.2 H${x} V22 L${x - 2.2} 23.2 Z`;
const ZERO = "M19.6 24 A4.4 6.2 0 1 0 28.4 24 A4.4 6.2 0 1 0 19.6 24 Z M22.6 24 A1.4 3.3 0 1 0 25.4 24 A1.4 3.3 0 1 0 22.6 24 Z";
const DIGITS = `${one(14)} ${ZERO} ${one(32)}`;
export default {
  name: "room-number", label: "Room number", group: "Hotel room", story: "Number plate lights up", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(PLATE, C, 1.6)}
  <path d="${PANEL}" fill="${C.light}"/>
  <path data-part="glow" d="${PANEL}" fill="${C.glow}" opacity="0"/>
  <path d="${DIGITS}" fill="${C.digit}" fill-rule="evenodd"/>
  <circle class="dt" cx="8.3" cy="24" r="1" fill="${C.shade}"/><circle class="dt" cx="39.7" cy="24" r="1" fill="${C.shade}"/>
  ${gloss(12, 13.4, 10)}
</svg>`,
  glyph: `
  <path d="${PLATE}"/><path class="ko" d="${PANEL}"/>
  <g data-part="glow" opacity="0"><path class="lit" d="${PANEL}"/></g>
  <path fill-rule="evenodd" d="${DIGITS}"/>`,
  line: `
  <path class="s" d="${PLATE}"/>
  <g data-part="glow" opacity="0"><path class="lit" d="${PANEL}"/></g>
  <path d="M12.6 20.2 L15.5 18.2 V30 M33.5 20.2 L36.4 18.2 V30"/>
  <ellipse cx="24" cy="24.1" rx="3.2" ry="5.2"/>`,
  parts: { glow: null },
  motion: [{ verb: "light", glow: "glow", flicker: true, hold: 650, tone: "ping" }],
  pen: { 0: [35.6, 7.4] },
};
