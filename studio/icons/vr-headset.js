import { solid, gloss } from "./kit.js";
const C = { base: "#84CC16", shade: "#5F9A0B", light: "#ECF9D2", accent: "#8B5CF6", accentShade: "#6A3CD1" };
// VR headset from the front: a wide visor with a nose cut-out, the head strap arching behind it.
const VISOR = "M11 15 H37 A7 7 0 0 1 44 22 V29 A7 7 0 0 1 37 36 H30.5 L28.3 32.6 A5 5 0 0 0 19.7 32.6 L17.5 36 H11 A7 7 0 0 1 4 29 V22 A7 7 0 0 1 11 15 Z";
const STRAP = "M8 22 A16 15 0 0 1 40 22 H34 A10 9.5 0 0 0 14 22 Z";
const PANEL = `x="10" y="19" width="28" height="8" rx="3"`;
export default {
  name: "vr-headset", label: "VR headset", group: "Devices", story: "Looks around, visor lights up", color: C.base, accent: C.accent,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="vr">
    <path d="${STRAP}" fill="${C.accent}"/>
    ${solid(VISOR, C, 1.6)}
    <rect ${PANEL} fill="${C.light}"/>
    <rect data-part="glow" ${PANEL} fill="#FFF6C8" opacity="0"/>
    <circle class="dt" cx="7.5" cy="25.5" r="1.2" fill="${C.shade}"/><circle class="dt" cx="40.5" cy="25.5" r="1.2" fill="${C.shade}"/>
    ${gloss(12, 16.6, 8)}</g>
</svg>`,
  glyph: `
  <g data-part="vr"><path d="${STRAP}"/><path class="gap" d="${VISOR}"/><path d="${VISOR}"/><rect class="ko" ${PANEL}/>
    <rect data-part="glow" x="13" y="21.5" width="22" height="3" rx="1.5" opacity="0"/></g>`,
  line: `
  <g data-part="vr"><path class="s ac" d="${STRAP}"/><path class="s" d="${VISOR}"/><rect class="s lt" ${PANEL}/>
    <rect data-part="glow" class="lit" ${PANEL} opacity="0"/></g>`,
  parts: { vr: null, glow: "vr" },
  motion: [
    { verb: "ring", sfx: "swoosh", part: "vr", pivot: [24, 40], style: "swing", amp: 7, cycles: 2 },
    { verb: "light", sfx: "sparkle", glow: "glow", blink: 1, hold: 500, delay: 200 },
  ],
  pen: { 0: "M10.81 21.53 L11.72 18.65 Q12.42 16.44 13.89 14.65 Q15.36 12.85 17.35 11.71 Q19.35 10.56 21.61 10.17 L21.67 10.16 Q24 9.75 26.33 10.16 L26.39 10.17 Q28.65 10.56 30.65 11.71 Q32.64 12.85 34.1 14.63 Q35.58 16.44 36.28 18.65 L37.19 21.53", 1: [34.4, 7.4] },
};
