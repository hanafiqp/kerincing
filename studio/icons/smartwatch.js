import { solid, gloss } from "./kit.js";
const C = { base: "#FF8A3D", shade: "#D9661C", light: "#FFE6D2", accent: "#5B6CFF", accentShade: "#3D4CD1" };
// Square watch on a wide strap; the heart on the face beats after the wrist buzz.
const STRAP_T = `x="15" y="4" width="18" height="11" rx="3"`;
const STRAP_B = `x="15" y="33" width="18" height="11" rx="3"`;
const CROWN = `x="35" y="20" width="5" height="8" rx="1.8"`;
const BODY = "M18 11 H30 A7 7 0 0 1 37 18 V30 A7 7 0 0 1 30 37 H18 A7 7 0 0 1 11 30 V18 A7 7 0 0 1 18 11 Z";
const SCREEN = `x="14.5" y="14.5" width="19" height="19" rx="4"`;
const HEART = "M24 29 C20 26.2 18.5 24 18.5 22 A2.75 2.75 0 0 1 24 21 A2.75 2.75 0 0 1 29.5 22 C29.5 24 28 26.2 24 29 Z";
export default {
  name: "smartwatch", label: "Smartwatch", group: "Devices", story: "Buzzes on the wrist, heart beats", color: C.base, accent: C.accent,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="watch">
    <rect ${STRAP_T} fill="${C.accent}"/><rect ${STRAP_B} fill="${C.accent}"/>
    <rect class="dt" x="22.5" y="39" width="3" height="3" rx="1.5" fill="${C.accentShade}"/>
    <rect ${CROWN} fill="${C.shade}"/>
    ${solid(BODY, C, 1.4)}
    <rect ${SCREEN} fill="${C.light}"/>
    <path data-part="heart" d="${HEART}" fill="${C.base}"/>
    ${gloss(16.5, 16, 6)}</g>
</svg>`,
  glyph: `
  <g data-part="watch"><rect ${STRAP_T}/><rect ${STRAP_B}/><rect class="ko dt" x="22.5" y="39" width="3" height="3" rx="1.5"/>
    <rect ${CROWN}/><path class="gap" d="${BODY}"/><path d="${BODY}"/><rect class="ko" ${SCREEN}/>
    <path data-part="heart" d="${HEART}"/></g>`,
  line: `
  <g data-part="watch"><rect class="s ac" ${STRAP_T}/><rect class="s ac" ${STRAP_B}/><rect class="s" ${CROWN}/>
    <path class="s" d="${BODY}"/><rect class="s lt" ${SCREEN}/>
    <path data-part="heart" class="s" d="${HEART}"/></g>`,
  parts: { watch: null, heart: "watch" },
  motion: [
    { verb: "ring", sfx: "beep", part: "watch", pivot: [24, 24], style: "rattle", amp: 5 },
    { verb: "pop", sfx: "heartbeat", part: "heart", scale: 1.3, beats: 2, gap: 120, delay: 950 },
  ],
  pen: { 3: [3.2, 6.6], 4: 0 },
};
