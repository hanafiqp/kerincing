import { solid, gloss } from "./kit.js";
const C = { base: "#3D8BFF", shade: "#2563D9", light: "#DCE9FF", glow: "#FFE27A" };
// Help kiosk: a round "i" sign on a short post above a narrow podium.
const SLAB = "M10 25 H38 A2 2 0 0 1 40 27 V27.5 A2 2 0 0 1 38 29.5 H10 A2 2 0 0 1 8 27.5 V27 A2 2 0 0 1 10 25 Z";
const BODY = "M11 29 H37 V41 A3 3 0 0 1 34 44 H14 A3 3 0 0 1 11 41 Z";
const disc = (cx, cy, r) => `M${cx - r} ${cy} A${r} ${r} 0 1 0 ${cx + r} ${cy} A${r} ${r} 0 1 0 ${cx - r} ${cy} Z`;
const SIGN = disc(24, 13.5, 10);
export default {
  name: "info-desk", label: "Info desk", group: "Concierge", story: "Info sign pops and lights up", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <rect x="22.5" y="21" width="3" height="5" fill="${C.shade}"/>
  ${solid(BODY, C, 1.5)}
  <rect class="dt" x="15" y="33" width="18" height="1.6" rx=".8" fill="${C.shade}"/><rect class="dt" x="15" y="37" width="18" height="1.6" rx=".8" fill="${C.shade}"/>
  ${solid(SLAB, C, 1.4)}${gloss(11, 26, 9)}
  <g data-part="sign">${solid(SIGN, C, 1.4)}
    <circle data-part="glow" cx="24" cy="13.5" r="8" fill="${C.glow}" opacity="0"/>
    <circle cx="24" cy="8" r="2.1" fill="${C.light}"/><rect x="22" y="12.5" width="4" height="8" rx="2" fill="${C.light}"/></g>
</svg>`,
  glyph: `
  <rect x="22.5" y="21" width="3" height="5"/>
  <path d="${BODY}"/><rect class="ko dt" x="15" y="33" width="18" height="1.6" rx=".8"/><rect class="ko dt" x="15" y="37" width="18" height="1.6" rx=".8"/>
  <path class="gap" d="${SLAB}"/><path d="${SLAB}"/>
  <g data-part="sign"><path class="gap" d="${SIGN}"/><path d="${SIGN}"/>
    <circle class="ko" cx="24" cy="8" r="2.1"/><rect class="ko" x="22" y="12.5" width="4" height="8" rx="2"/>
    <circle data-part="glow" class="lit" cx="24" cy="13.5" r="8" opacity="0"/></g>`,
  line: `
  <path class="s" d="${BODY}"/><path class="dt" d="M16 35.5 H32"/>
  <path class="s" d="${SLAB}"/>
  <g data-part="sign"><path class="s" d="${SIGN}"/>
    <circle data-part="glow" class="lit" cx="24" cy="13.5" r="8.2" opacity="0"/>
    <circle class="s lt" cx="24" cy="8" r="2"/><rect class="s lt" x="22" y="12.5" width="4" height="8" rx="2"/></g>`,
  parts: { sign: null, glow: "sign" },
  motion: [
    { verb: "pop", part: "sign", scale: 1.15, tone: "none" },
    { verb: "light", glow: "glow", hold: 600, tone: "ping", delay: 60 },
  ],
  pen: { 0: [29.6, 6.2], 2: "M38.7 27.25 L9.3 27.25", 3: [33.8, 6.2], 6: "M24 13.8 L24 19.2" },
};
