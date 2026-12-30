import { solid, gloss } from "./kit.js";
const C = { base: "#4F7BFF", shade: "#3257D6", light: "#DDE6FF", accent: "#FFC940", accentShade: "#D99A1A" };
// SD card with its cut corner, gold contacts on top and a big label. It clicks up into the slot and back.
const CARD = "M14 6 H29 L38 15 V40 A4 4 0 0 1 34 44 H14 A4 4 0 0 1 10 40 V10 A4 4 0 0 1 14 6 Z";
const PINS = `x="14" y="10" width="15" height="7" rx="1.5"`;
const LABEL = `x="14" y="21" width="20" height="19" rx="2.5"`;
export default {
  name: "sd-card", label: "SD card", group: "Devices", story: "Clicks into the slot, saved chime", color: C.base, accent: C.accent,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="card">
    <rect class="dt" x="8.5" y="22" width="3" height="5" rx="1" fill="${C.shade}"/>
    ${solid(CARD, C, 1.6)}
    <rect ${PINS} fill="${C.accent}"/>
    <rect class="dt" x="17.4" y="10" width="1.2" height="7" fill="${C.accentShade}"/><rect class="dt" x="21" y="10" width="1.2" height="7" fill="${C.accentShade}"/>
    <rect class="dt" x="24.6" y="10" width="1.2" height="7" fill="${C.accentShade}"/>
    <rect ${LABEL} fill="${C.light}"/>
    <rect class="dt" x="17" y="25" width="10" height="2" rx="1" fill="${C.base}" opacity=".5"/>
    <rect data-part="flash" ${LABEL} fill="#fff" opacity="0"/>
    ${gloss(31, 18, 4)}</g>
</svg>`,
  glyph: `
  <g data-part="card"><path d="${CARD}"/><rect class="ko" ${PINS}/>
    <rect class="dt" x="18" y="10" width="1.6" height="7"/><rect class="dt" x="23" y="10" width="1.6" height="7"/>
    <rect class="ko" ${LABEL}/><rect data-part="flash" x="17" y="24" width="14" height="13" rx="2" opacity="0"/></g>`,
  line: `
  <g data-part="card"><path class="s" d="${CARD}"/><rect class="s ac" ${PINS}/><rect class="s lt" ${LABEL}/>
    <path class="dt" d="M17.5 26 H27"/>
    <rect data-part="flash" class="lit" ${LABEL} opacity="0"/></g>`,
  parts: { card: null, flash: "card" },
  motion: [
    { verb: "slide", part: "card", by: [0, -3], hold: 420, material: "switch" },
    { verb: "light", sfx: "success", glow: "flash", hold: 260, delay: 140 },
  ],
  pen: { 0: [18.2, 7.4] },
};
