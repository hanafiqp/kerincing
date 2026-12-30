import { solid, gloss } from "./kit.js";
const C = { base: "#10B981", shade: "#0B8A60", light: "#D1FAE5", beam: "#FF4D6D", glow: "#FFD23F" };
const BOARD = "M10 6 H38 A4 4 0 0 1 42 10 V38 A4 4 0 0 1 38 42 H10 A4 4 0 0 1 6 38 V10 A4 4 0 0 1 10 6 Z";
const PANEL = `x="9.5" y="9.5" width="29" height="29" rx="2.5"`;
// Three finder squares are the kept detail; the little modules are decoration.
const FINDERS = [["f1", 12, 12], ["f2", 27, 12], ["f3", 12, 27]];
const MODS = [[28, 28], [32.5, 28], [28, 32.5], [32.5, 32.5], [23, 13], [23, 18], [13, 23], [18, 23], [23, 23]];
export default {
  name: "qr-code", label: "QR code", group: "Payments", story: "Scan beam sweeps, corners light up", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(BOARD, C)}<rect ${PANEL} fill="${C.light}"/>
  ${FINDERS.map(([n, x, y]) => `<rect x="${x}" y="${y}" width="9" height="9" rx="2" fill="${C.base}"/>
  <rect x="${x + 2.5}" y="${y + 2.5}" width="4" height="4" rx="1" fill="${C.light}"/>
  <rect data-part="${n}" x="${x + 2.5}" y="${y + 2.5}" width="4" height="4" rx="1" fill="${C.glow}" opacity="0"/>`).join("")}
  ${MODS.map(([x, y]) => `<rect class="dt" x="${x}" y="${y}" width="3" height="3" rx=".8" fill="${C.base}"/>`).join("")}
  <g data-part="beam"><rect data-part="beamGlow" x="8" y="10.5" width="32" height="2.4" rx="1.2" fill="${C.beam}" opacity="0"/></g>
</svg>`,
  glyph: `
  <path d="${BOARD}"/><rect class="ko" ${PANEL}/>
  ${FINDERS.map(([n, x, y]) => `<rect x="${x}" y="${y}" width="9" height="9" rx="2"/><rect class="ko" x="${x + 2.5}" y="${y + 2.5}" width="4" height="4" rx="1"/>
  <rect data-part="${n}" x="${x + 2.5}" y="${y + 2.5}" width="4" height="4" rx="1" opacity="0"/>`).join("")}
  ${MODS.map(([x, y]) => `<rect class="dt" x="${x}" y="${y}" width="3" height="3" rx=".8"/>`).join("")}
  <g data-part="beam"><rect data-part="beamGlow" x="8" y="10.5" width="32" height="2.4" rx="1.2" opacity="0"/></g>`,
  line: `
  <path class="s lt" d="${BOARD}"/>
  ${FINDERS.map(([n, x, y]) => `<rect class="s" x="${x}" y="${y}" width="9" height="9" rx="2"/>
  <rect data-part="${n}" class="lit" x="${x + 2.2}" y="${y + 2.2}" width="4.6" height="4.6" rx="1" opacity="0"/>`).join("")}
  <path class="dt" d="M29 29.5 H35 M29 34.5 H31 M23.5 14 V19.5 M14 24 H24"/>
  <g data-part="beam"><rect data-part="beamGlow" class="lit" x="8" y="10.5" width="32" height="2.4" rx="1.2" opacity="0"/></g>`,
  parts: { f1: null, f2: null, f3: null, beam: null, beamGlow: "beam" },
  motion: [
    { verb: "light", sfx: "beep", glow: "beamGlow", hold: 230, tone: "none" },
    { verb: "slide", part: "beam", by: [0, 26], hold: 420, material: "zip" },
    { verb: "light", glow: ["f1", "f2", "f3"], hold: 420, tone: "ping", delay: 820 },
  ],
  pen: { 0: [35.6, 7.4] },
};
