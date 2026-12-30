import { solid, gloss } from "./kit.js";
const C = { base: "#8B5CF6", shade: "#6A3FD4", light: "#E4D9FF", accent: "#FF5C8A" };
// Controller seen from the front: two grips hang down, D-pad left, two face buttons right.
const BODY = "M15 14 H33 C38.5 14 41.5 18 42.3 24 L43.3 31 C43.8 35 41.5 37.5 38.5 37.5 C36 37.5 34.6 36 33.2 33.5 L31.8 31 H16.2 L14.8 33.5 C13.4 36 12 37.5 9.5 37.5 C6.5 37.5 4.2 35 4.7 31 L5.7 24 C6.5 18 9.5 14 15 14 Z";
const DPAD = "M12 18 H16 V20.5 H18.5 V24.5 H16 V27 H12 V24.5 H9.5 V20.5 H12 Z";
export default {
  name: "gamepad", label: "Gamepad", group: "Leisure", story: "Button pressed, lights up, blips", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(BODY, C)}
  <path d="${DPAD}" fill="${C.shade}" stroke="${C.shade}" stroke-width="1.2" stroke-linejoin="round"/>
  <rect class="dt" x="20.5" y="21.2" width="3" height="1.8" rx=".9" fill="${C.light}" opacity=".7"/>
  <rect class="dt" x="25" y="21.2" width="3" height="1.8" rx=".9" fill="${C.light}" opacity=".7"/>
  ${gloss(19, 16.4, 8)}
  <circle class="sh" cx="29" cy="20.9" r="2.8" fill="${C.shade}"/>
  <circle cx="29" cy="20" r="2.8" fill="${C.light}"/>
  <circle class="sh" cx="35.5" cy="26.4" r="2.8" fill="${C.shade}"/>
  <g data-part="btnA">
    <circle cx="35.5" cy="25.5" r="2.8" fill="${C.light}"/>
    <circle data-part="btnAGlow" cx="35.5" cy="25.5" r="2.8" fill="${C.accent}" opacity="0"/></g>
</svg>`,
  glyph: `
  <path d="${BODY}"/><path class="ko" d="${DPAD}"/>
  <rect class="ko dt" x="20.5" y="21" width="3" height="2" rx="1"/><rect class="ko dt" x="25" y="21" width="3" height="2" rx="1"/>
  <circle class="ko" cx="29" cy="20" r="2.8"/>
  <g data-part="btnA"><circle class="ko" cx="35.5" cy="25.5" r="2.8"/><circle data-part="btnAGlow" cx="35.5" cy="25.5" r="2.8" opacity="0"/></g>`,
  line: `
  <path class="s" d="${BODY}"/><path d="M10.5 22.5 H17.5 M14 19 V26"/>
  <circle class="s lt" cx="29" cy="20" r="2.6"/>
  <g data-part="btnA"><circle class="s lt" cx="35.5" cy="25.5" r="2.6"/><circle data-part="btnAGlow" class="lit" cx="35.5" cy="25.5" r="1.6" opacity="0"/></g>`,
  parts: { btnA: null, btnAGlow: "btnA" },
  motion: [{ verb: "press", sfx: "boot", part: "btnA", depth: 0.9, glow: "btnAGlow", ding: 1568 }],
  pen: { 0: [24.2, 7.4] },
};
