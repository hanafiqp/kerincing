import { solid } from "./kit.js";
const C = { base: "#1FB0D6", shade: "#1386A8", light: "#DFF6FC", hand: "#0E4A5C" };
const STRAP = { base: "#C77D3A", shade: "#9C5A22" };
const disc = (cx, cy, r) => `M${cx - r} ${cy} A${r} ${r} 0 1 0 ${cx + r} ${cy} A${r} ${r} 0 1 0 ${cx - r} ${cy} Z`;
// Wristwatch seen flat: leather strap ends above and below, a round case, the crown at 3 o'clock.
// Pressing the crown switches on the face light (a night light), with a beep.
const TOP = "M17 4 H31 A1.5 1.5 0 0 1 32.5 5.5 V14 H15.5 V5.5 A1.5 1.5 0 0 1 17 4 Z";
const BOT = "M15.5 34 H32.5 V42.5 A1.5 1.5 0 0 1 31 44 H17 A1.5 1.5 0 0 1 15.5 42.5 Z";
const CASE = disc(24, 24, 13.5);
const FACE = disc(24, 24, 10);
// Line layer glow: a lit ring round the dial (inner edge wound the other way), so the hands stay on cream
// in every style; a full lit disc would swallow the hands in outline and duotone.
const GLOW_RING = `${FACE} M17.2 24 A6.8 6.8 0 1 1 30.8 24 A6.8 6.8 0 1 1 17.2 24 Z`;
const CROWN = `x="36.5" y="21.2" width="4.5" height="5.6" rx="1.6"`;
export default {
  name: "wristwatch", label: "Wristwatch", group: "Time", story: "Crown press lights the face, beep", color: C.base, accent: STRAP.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <path d="${TOP}" fill="${STRAP.base}"/><path d="${BOT}" fill="${STRAP.base}"/>
  <rect class="dt" x="22.6" y="37" width="2.8" height="2.8" rx="1.4" fill="${STRAP.shade}"/><rect class="dt" x="15.5" y="12" width="17" height="2" fill="${STRAP.shade}"/>
  <g data-part="crown"><rect ${CROWN} fill="${C.shade}"/></g>
  ${solid(CASE, C)}
  <path d="${FACE}" fill="${C.light}"/>
  <path data-part="glow" d="${FACE}" fill="#FFE27A" opacity="0"/>
  ${[0, 90, 180, 270].map((a) => `<rect class="dt" x="23.1" y="15.2" width="1.8" height="2.4" rx=".9" fill="${C.shade}" transform="rotate(${a} 24 24)"/>`).join("")}
  <path d="M24 24 V17 M24 24 L28.6 26.6" fill="none" stroke="${C.hand}" stroke-width="2.4" stroke-linecap="round"/>
  <circle cx="24" cy="24" r="1.8" fill="${C.hand}"/>
</svg>`,
  glyph: `
  <path d="${TOP}"/><path d="${BOT}"/>
  <g data-part="crown"><rect ${CROWN}/></g>
  <path class="gap" d="${CASE}"/><path d="${CASE}"/><path class="ko" d="${FACE}"/>
  <path data-part="glow" class="lit" d="${FACE}" opacity="0"/>
  <rect x="22.8" y="16.6" width="2.4" height="8.6" rx="1.2"/><rect x="22.8" y="22.8" width="2.4" height="6.4" rx="1.2" transform="rotate(-60 24 24)"/>
  <circle cx="24" cy="24" r="2"/>`,
  line: `
  <path class="s ac" d="${TOP}"/><path class="s ac" d="${BOT}"/>
  <g data-part="crown"><rect class="s" ${CROWN}/></g>
  <path class="s" d="${CASE}"/><path class="s lt" d="${FACE}"/>
  <path data-part="glow" class="s lit" d="${GLOW_RING}" opacity="0"/>
  <path d="M24 24 V17.5 M24 24 L28 26.3"/><circle class="dot" cx="24" cy="24" r="2"/>`,
  parts: { crown: null, glow: null },
  motion: [{ verb: "light", glow: "glow", press: "crown", hold: 650, sfx: "beep" }],
  pen: { 3: [78.2, 6.2], 4: 0 },
};
