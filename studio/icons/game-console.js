import { solid, gloss } from "./kit.js";
const C = { base: "#FF5A5F", shade: "#D63A40", light: "#FFE0E1", accent: "#FFC940", accentShade: "#D99A1A" };
// Handheld console held sideways: d-pad on the left grip, a button on the right, screen in the middle.
const BODY = "M14 12 H34 A10 10 0 0 1 44 22 V26 A10 10 0 0 1 34 36 H14 A10 10 0 0 1 4 26 V22 A10 10 0 0 1 14 12 Z";
const SCREEN = `x="16.5" y="16" width="15" height="16" rx="2.5"`;
const DPAD = "M8 20.2 H11.6 V22.2 H13.6 V25.8 H11.6 V27.8 H8 V25.8 H6 V22.2 H8 Z";
const BTN = `cx="38" cy="24" r="3.2"`;
export default {
  name: "game-console", label: "Game console", group: "Devices", story: "Button pressed, screen flashes, coin", color: C.base, accent: C.accent,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(BODY, C, 1.6)}
  <rect ${SCREEN} fill="${C.light}"/>
  <path d="${DPAD}" fill="${C.accent}"/>
  <circle class="dt" cx="38" cy="16.6" r="1.6" fill="${C.light}"/>
  <circle data-part="btnA" ${BTN} fill="${C.accent}"/>
  <g data-part="screenGlow" opacity="0"><rect ${SCREEN} fill="#fff"/>
    <rect class="dt" x="21.5" y="21" width="5" height="5" rx="1" fill="${C.accent}"/></g>
  ${gloss(14, 13.8, 8)}
</svg>`,
  glyph: `
  <path d="${BODY}"/><rect class="ko" ${SCREEN}/><path class="ko" d="${DPAD}"/>
  <circle class="ko dt" cx="38" cy="16.6" r="1.6"/>
  <circle data-part="btnA" class="ko" ${BTN}/>
  <g data-part="screenGlow" opacity="0"><rect x="20.5" y="20" width="7" height="7" rx="1.5"/></g>`,
  line: `
  <path class="s" d="${BODY}"/><rect class="s lt" ${SCREEN}/>
  <path class="s ac" d="${DPAD}"/>
  <circle data-part="btnA" class="s ac" ${BTN}/>
  <rect data-part="screenGlow" class="lit" ${SCREEN} opacity="0"/>`,
  parts: { btnA: null, screenGlow: null },
  motion: [
    { verb: "press", sfx: "coin", part: "btnA", depth: 1.2 },
    { verb: "light", glow: "screenGlow", blink: 1, hold: 300, tone: "none", delay: 60 },
  ],
  pen: { 0: [21.2, 7.4] },
};
