import { solid, gloss } from "./kit.js";
const C = { base: "#6D5BFF", shade: "#4A3BD1", light: "#E2DEFF", screenOn: "#7CF0C0", cash: "#3DD68C", cashShade: "#22A866" };
// The face (screen, keys) is drawn over the notes; its bottom edge is the cash slot.
// The notes wait inside, behind the face, and slide down out of the slot.
const FACE = "M13 4 H35 A4 4 0 0 1 39 8 V31 H9 V8 A4 4 0 0 1 13 4 Z";
const BASE = "M9 29 H39 V40 A4 4 0 0 1 35 44 H13 A4 4 0 0 1 9 40 Z";
const SCREEN = `x="13" y="8" width="22" height="11" rx="2.5"`;
const CASH = `x="15" y="19" width="18" height="11" rx="2"`;
export default {
  name: "atm", label: "Cash machine", group: "Payments", story: "Screen lights, cash slides out", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(BASE, C, 1.5)}
  <rect x="12" y="30.5" width="24" height="2.6" rx="1.3" fill="${C.shade}"/>
  <g data-part="cash"><rect ${CASH} fill="${C.cash}"/><circle class="dt" cx="24" cy="26" r="2.2" fill="${C.cashShade}"/>
    <rect class="dt" x="17" y="27" width="3" height="1.6" rx=".8" fill="${C.cashShade}"/><rect class="dt" x="28" y="27" width="3" height="1.6" rx=".8" fill="${C.cashShade}"/></g>
  <path d="${FACE}" fill="${C.base}"/>
  <rect ${SCREEN} fill="${C.light}"/>
  <rect data-part="screenOn" ${SCREEN} fill="${C.screenOn}" opacity="0"/>
  ${[14, 21.5, 29].map((x) => `<rect class="dt" x="${x}" y="22.5" width="5" height="2.4" rx="1.2" fill="${C.light}" opacity=".8"/>`).join("")}
  <rect class="dt" x="21" y="26.5" width="6" height="1.6" rx=".8" fill="${C.shade}"/>
  ${gloss(14, 5.6, 7)}
</svg>`,
  glyph: `
  <path d="${BASE}"/><rect class="ko" x="12" y="31" width="24" height="2.4" rx="1.2"/>
  <g data-part="cash"><rect class="gap" ${CASH}/><rect ${CASH}/><circle class="ko dt" cx="24" cy="26" r="2.2"/></g>
  <path class="gap" d="${FACE}"/><path d="${FACE}"/>
  <rect class="ko" ${SCREEN}/>
  <rect data-part="screenOn" x="15.5" y="10.5" width="17" height="6" rx="1.5" opacity="0"/>
  ${[14, 21.5, 29].map((x) => `<rect class="ko dt" x="${x}" y="22.5" width="5" height="2.4" rx="1.2"/>`).join("")}`,
  line: `
  <path class="s" d="${BASE}"/>
  <g data-part="cash"><rect class="s lt" ${CASH}/><circle class="dot dt" cx="24" cy="26" r="1.4"/></g>
  <path class="s" d="${FACE}"/>
  <rect class="s lt" ${SCREEN}/>
  <rect data-part="screenOn" class="lit" x="16" y="11" width="16" height="5" rx="1.5" opacity="0"/>
  <path class="dt" d="M15 24 H33"/>`,
  parts: { cash: null, screenOn: null },
  motion: [
    { verb: "light", sfx: "coin", glow: "screenOn", hold: 900, tone: "ping" },
    { verb: "slide", part: "cash", by: [0, 11], hold: 650, material: "drawer", delay: 200 },
  ],
  pen: { 0: [48.8, 6.3], 3: [29.6, 7.4] },
};
