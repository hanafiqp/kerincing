import { solid, gloss } from "./kit.js";
const C = { base: "#12B886", shade: "#0B8A64", light: "#E6FBF3", can: "#FF6B6B", canShade: "#D9484F", snack: "#FFC94D", tray: "#0B6E50" };
// Snack machine: glass front with two shelves, a button panel on the right, a pick-up tray at the bottom.
const BODY = "M11 4 H37 A3 3 0 0 1 40 7 V41 A3 3 0 0 1 37 44 H11 A3 3 0 0 1 8 41 V7 A3 3 0 0 1 11 4 Z";
const WIN = "M13.5 8 H27.5 A2 2 0 0 1 29.5 10 V29 A2 2 0 0 1 27.5 31 H13.5 A2 2 0 0 1 11.5 29 V10 A2 2 0 0 1 13.5 8 Z";
const TRAY = "M13.5 34 H27.5 A2 2 0 0 1 29.5 36 V39 A2 2 0 0 1 27.5 41 H13.5 A2 2 0 0 1 11.5 39 V36 A2 2 0 0 1 13.5 34 Z";
const CAN = "M15.5 22.5 H19.5 A1.2 1.2 0 0 1 20.7 23.7 V29.5 A1 1 0 0 1 19.7 30.5 H15.3 A1 1 0 0 1 14.3 29.5 V23.7 A1.2 1.2 0 0 1 15.5 22.5 Z";
const CAN2 = "M23 22.5 H27 A1.2 1.2 0 0 1 28.2 23.7 V29.5 A1 1 0 0 1 27.2 30.5 H22.8 A1 1 0 0 1 21.8 29.5 V23.7 A1.2 1.2 0 0 1 23 22.5 Z";
const SNACKS = "M14 11.5 H19.5 V18.5 H14 Z M22 11.5 H27.5 V18.5 H22 Z";
export default {
  name: "vending-machine", label: "Vending machine", group: "Shopping", story: "Button pressed, can drops to the tray", color: C.base, accent: C.can,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(BODY, C, 1.6)}
  <path d="${WIN}" fill="${C.light}"/>
  <path d="${TRAY}" fill="${C.tray}"/>
  <path d="${SNACKS}" fill="${C.snack}"/>
  <rect class="dt" x="12.5" y="19" width="16" height="1.4" rx=".7" fill="${C.shade}" opacity=".5"/>
  <rect class="dt" x="12.5" y="30" width="16" height="1" rx=".5" fill="${C.shade}" opacity=".5"/>
  <path d="${CAN2}" fill="${C.can}"/><rect class="dt" x="21.8" y="25" width="6.4" height="1.6" fill="${C.light}" opacity=".7"/>
  <rect x="32.5" y="9" width="3" height="7" rx="1.5" fill="${C.tray}"/>
  <rect class="dt" x="31.5" y="27" width="5" height="1.6" rx=".8" fill="${C.light}" opacity=".7"/><rect class="dt" x="31.5" y="30.5" width="5" height="1.6" rx=".8" fill="${C.light}" opacity=".7"/>
  <g data-part="button"><rect x="31" y="19" width="6" height="5" rx="1.6" fill="${C.snack}"/>
    <rect data-part="glow" x="31" y="19" width="6" height="5" rx="1.6" fill="#fff" opacity="0"/></g>
  ${gloss(10.5, 6, 1.6).replace('height="1.6"', 'height="12"')}
  <g data-part="can"><path d="${CAN}" fill="${C.can}"/><rect class="dt" x="14.3" y="25" width="6.4" height="1.6" fill="${C.light}" opacity=".7"/></g>
</svg>`,
  glyph: `
  <path d="${BODY}"/>
  <path class="ko" d="${WIN}"/><path class="ko" d="${TRAY}"/>
  <path class="dt" d="${SNACKS}"/><path d="${CAN2}"/>
  <rect class="ko" x="32.5" y="9" width="3" height="7" rx="1.5"/>
  <g data-part="button"><rect class="ko" x="31" y="19" width="6" height="5" rx="1.6"/>
    <rect data-part="glow" class="lit" x="31" y="19" width="6" height="5" rx="1.6" opacity="0"/></g>
  <g data-part="can"><path d="${CAN}"/></g>`,
  line: `
  <path class="s" d="${BODY}"/>
  <path class="s lt" d="${WIN}"/><path class="s lt" d="${TRAY}"/>
  <path d="M12 19 H29"/><path class="s ac" d="${CAN2}"/>
  <path d="M34 10 V15"/>
  <g data-part="button"><rect class="s lt" x="31" y="19" width="6" height="5" rx="2"/>
    <rect data-part="glow" class="lit" x="31" y="19" width="6" height="5" rx="2" opacity="0"/></g>
  <g data-part="can"><path class="s ac" d="${CAN}"/></g>`,
  parts: { button: null, glow: "button", can: null },
  motion: [
    { verb: "press", sfx: "coin", part: "button", depth: 1.2, glow: "glow" },
    { verb: "slide", part: "can", by: [0, 10.5], hold: 520, delay: 260, material: "none" },
  ],
  pen: { 0: [32, 7.4] },
};
