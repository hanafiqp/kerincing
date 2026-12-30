import { solid, gloss } from "./kit.js";
const C = { base: "#6E7BFF", shade: "#4A57DB", light: "#E3E6FF", grille: "#C9CEFF", led: "#FF5A6E", ledOff: "#3A44A8" };
// Handheld mic: round grille on a collar, tapered handle with a power light.
const HEAD = "M14.5 14 A9.5 9.5 0 0 1 33.5 14 A9.5 9.5 0 0 1 14.5 14 Z";
const COLLAR = `x="18" y="22" width="12" height="4.5" rx="2"`;
const HANDLE = "M18.8 25 H29.2 L27.6 40.8 A3 3 0 0 1 24.6 43.6 H23.4 A3 3 0 0 1 20.4 40.8 Z";
// Sound waves either side of the head, mirrored so they grow out from it.
const P = (r, a) => `${(24 + r * Math.cos((a * Math.PI) / 180)).toFixed(2)} ${(14 + r * Math.sin((a * Math.PI) / 180)).toFixed(2)}`;
const arc = (kind, r, mid, s = 22) => kind === "glyph"
  ? `<path d="M${P(r + 1.1, mid - s)} A${r + 1.1} ${r + 1.1} 0 0 1 ${P(r + 1.1, mid + s)} L${P(r - 1.1, mid + s)} A${r - 1.1} ${r - 1.1} 0 0 0 ${P(r - 1.1, mid - s)} Z"/>`
  : `<path d="M${P(r, mid - s)} A${r} ${r} 0 0 1 ${P(r, mid + s)}"/>`;
const waves = (kind) => [arc(kind, 14.5, 180), arc(kind, 19, 180), arc(kind, 14.5, 0), arc(kind, 19, 0)].join("");
export default {
  name: "microphone", label: "Microphone", group: "Celebration", story: "Tap! The mic goes live", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="waves" opacity="0" fill="none" stroke="${C.shade}" stroke-width="2.2" stroke-linecap="round">${waves("svg")}</g>
  <g data-part="mic">
    ${solid(HANDLE, C, 1.2)}
    <rect class="dt" x="21.5" y="35" width="5" height="1.4" rx=".7" fill="${C.shade}"/>
    <circle cx="24" cy="31" r="1.7" fill="${C.ledOff}"/>
    <circle data-part="led" cx="24" cy="31" r="1.7" fill="${C.led}" opacity="0"/>
    <path class="sh" d="${HEAD}" fill="${C.shade}" transform="translate(0 1.2)"/>
    <path d="${HEAD}" fill="${C.grille}"/>
    <path class="dt" d="M16 10.5 H32 M15 14 H33 M16 17.5 H32 M20.5 5.2 V22.8 M24 4.5 V23.5 M27.5 5.2 V22.8" fill="none" stroke="${C.light}" stroke-width="1.6"/>
    <rect ${COLLAR} fill="${C.shade}"/>
    ${gloss(18, 7, 4)}</g>
</svg>`,
  glyph: `
  <g data-part="waves" opacity="0">${waves("glyph")}</g>
  <g data-part="mic">
    <path d="${HANDLE}"/>
    <circle class="ko" cx="24" cy="31" r="1.8"/>
    <circle data-part="led" class="lit" cx="24" cy="31" r="1.8" opacity="0"/>
    <path d="${HEAD}"/><rect class="ko dt" x="15.5" y="13.2" width="17" height="1.6"/>
    <rect class="gap" ${COLLAR}/><rect ${COLLAR}/></g>`,
  line: `
  <g data-part="waves" opacity="0">${waves("line")}</g>
  <g data-part="mic">
    <path class="s" d="${HANDLE}"/>
    <circle class="dot" cx="24" cy="32" r="1"/>
    <circle data-part="led" class="lit" cx="24" cy="32" r="2" opacity="0"/>
    <path class="s lt" d="${HEAD}"/><path class="dt" d="M16.5 11.5 H31.5"/>
    <rect class="s" ${COLLAR}/></g>`,
  parts: { waves: null, mic: null, led: "mic" },
  motion: [
    { verb: "press", part: "mic", depth: 1.6 },
    { verb: "light", glow: "led", rays: "waves", hold: 650, tone: "none", delay: 70 },
  ],
  pen: { 4: [14.6, 5.6], 7: [21.2, 5.6], 9: "M28.7 24.25 L19.3 24.25" },
};
