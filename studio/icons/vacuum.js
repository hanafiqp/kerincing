import { solid, gloss } from "./kit.js";
const C = { base: "#FD7E14", shade: "#D9620A", light: "#FFE8CC", hose: "#5C6B7A", wand: "#ADB5BD", tyre: "#3A3F4B", glow: "#FFE066", lamp: "#9C4A07" };
// Canister vacuum: body on a big wheel, hose arcs up to the wand, the floor nozzle sweeps.
const BODY = "M4 34.5 V31 A9 9 0 0 1 13 22 H17 A9 9 0 0 1 26 31 V34.5 A3 3 0 0 1 23 37.5 H7 A3 3 0 0 1 4 34.5 Z";
const HOSE_L = "M22 25 A9 9 0 0 1 31 16";
const HOSE_G = "M20.5 25 A10.5 10.5 0 0 1 31 14.5 V17.5 A7.5 7.5 0 0 0 23.5 25 Z";
const NOZZLE = "M31.25 36.5 H41.75 A2.25 2.25 0 0 1 44 38.75 V39 A2 2 0 0 1 42 41 H31 A2 2 0 0 1 29 39 V38.75 A2.25 2.25 0 0 1 31.25 36.5 Z";
const bar = (x1, y1, x2, y2, w = 2.2) => { const L = Math.hypot(x2 - x1, y2 - y1), r = w / 2, nx = (-(y2 - y1) / L) * r, ny = ((x2 - x1) / L) * r, f = (v) => +v.toFixed(2);
  return `<path d="M${f(x1 + nx)} ${f(y1 + ny)} L${f(x2 + nx)} ${f(y2 + ny)} A${r} ${r} 0 0 0 ${f(x2 - nx)} ${f(y2 - ny)} L${f(x1 - nx)} ${f(y1 - ny)} A${r} ${r} 0 0 0 ${f(x1 + nx)} ${f(y1 + ny)} Z"/>`; };
export default {
  name: "vacuum", label: "Vacuum cleaner", group: "Housekeeping", story: "Hums on, nozzle sweeps the floor", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <path d="${HOSE_L}" fill="none" stroke="${C.hose}" stroke-width="3" stroke-linecap="round"/>
  <path class="dt" d="${HOSE_L}" fill="none" stroke="#8796A5" stroke-width="3" stroke-dasharray=".8 2.2"/>
  <g data-part="wand">
    <path d="M31 16 L36.5 37" fill="none" stroke="${C.wand}" stroke-width="2.6" stroke-linecap="round"/>
    ${solid(NOZZLE, C, 1.2)}
    <circle cx="31" cy="16" r="2.8" fill="${C.shade}"/></g>
  ${solid(BODY, C, 1.4)}
  <circle cx="16" cy="29" r="2.2" fill="${C.lamp}"/>
  <circle data-part="lamp" cx="16" cy="29" r="2.2" fill="${C.glow}" opacity="0"/>
  <rect class="dt" x="20" y="27" width="3.5" height="1.6" rx=".8" fill="${C.light}"/>
  ${gloss(8, 25.5, 6)}
  <circle cx="10" cy="38" r="4.5" fill="${C.tyre}"/><circle cx="10" cy="38" r="1.8" fill="${C.light}"/>
</svg>`,
  glyph: `
  <path d="${HOSE_G}"/>
  <g data-part="wand">${bar(31, 16, 36.5, 37, 2.6)}<path class="gap" d="${NOZZLE}"/><path d="${NOZZLE}"/><circle cx="31" cy="16" r="2.8"/></g>
  <path class="gap" d="${BODY}"/><path d="${BODY}"/>
  <circle class="ko" cx="16" cy="29" r="2.2"/><circle data-part="lamp" class="lit" cx="16" cy="29" r="1.3" opacity="0"/>
  <circle class="gap" cx="10" cy="38" r="4.5"/><circle cx="10" cy="38" r="4.5"/><circle class="ko" cx="10" cy="38" r="1.6"/>`,
  line: `
  <path d="${HOSE_L}"/>
  <g data-part="wand"><path d="M31 16 L36.5 37"/><path class="s" d="${NOZZLE}"/><circle class="s" cx="31" cy="16" r="2.4"/></g>
  <path class="s" d="${BODY}"/>
  <circle class="dot" cx="16" cy="29" r="1"/><circle data-part="lamp" class="lit" cx="16" cy="29" r="2.4" opacity="0"/>
  <circle class="s" cx="10" cy="38" r="4.2"/><circle class="dot" cx="10" cy="38" r="1"/>`,
  parts: { wand: null, lamp: null },
  motion: [
    { verb: "light", glow: "lamp", hold: 1100, tone: "hum" },
    { verb: "ring", part: "wand", pivot: [31, 16], style: "swing", amp: 7, cycles: 3, tone: "none", delay: 120 },
  ],
};
