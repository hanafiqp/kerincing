import { solid, gloss } from "./kit.js";
const C = { base: "#6366F1", shade: "#4547D4", light: "#E3E4FF", rec: "#FF4D4F" };
// Video camera: a rounded body with the caller on its screen, a flared lens on the right, a rec light.
const BODY = "M9 12 H28 A5 5 0 0 1 33 17 V31 A5 5 0 0 1 28 36 H9 A5 5 0 0 1 4 31 V17 A5 5 0 0 1 9 12 Z";
const LENS = "M32 20.5 L41.6 14.8 Q44 13.6 44 16.2 V31.8 Q44 34.4 41.6 33.2 L32 27.5 Z";
const SCREEN = `x="8" y="16" width="17.5" height="16" rx="3"`;
const SHOULDERS = "M10.8 32 C10.8 29.6 13.6 28 16.75 28 C19.9 28 22.7 29.6 22.7 32 Z";
export default {
  name: "video-call", label: "Video call", group: "Communication", story: "Rec light blinks on, caller pops in", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(LENS, C, 1.6)}
  ${solid(BODY, C, 1.8)}
  <rect ${SCREEN} fill="${C.light}"/>
  <g data-part="caller"><circle cx="16.75" cy="21.6" r="3.4" fill="${C.base}"/><path d="${SHOULDERS}" fill="${C.base}"/></g>
  <circle cx="29" cy="17.2" r="2" fill="${C.shade}"/>
  <circle data-part="rec" cx="29" cy="17.2" r="2.2" fill="${C.rec}" opacity="0"/>
  ${gloss(9, 13.8, 8)}
</svg>`,
  glyph: `
  <path d="${LENS}"/>
  <path class="gap" d="${BODY}"/><path d="${BODY}"/>
  <rect class="ko" ${SCREEN}/>
  <g data-part="caller"><circle cx="16.75" cy="21.6" r="3.4"/><path d="${SHOULDERS}"/></g>
  <circle class="ko" cx="29" cy="17.2" r="1.8"/>
  <circle data-part="rec" class="ko" cx="29" cy="17.2" r="2.6" opacity="0"/>`,
  line: `
  <path class="s" d="${LENS}"/>
  <path class="s" d="${BODY}"/>
  <rect class="s lt" ${SCREEN}/>
  <g data-part="caller"><circle class="s" cx="16.75" cy="21.6" r="3.4"/><path class="s" d="${SHOULDERS}"/></g>
  <circle class="dot" cx="29" cy="17.2" r="1.2"/>
  <circle data-part="rec" class="lit" cx="29" cy="17.2" r="2.4" opacity="0"/>`,
  parts: { caller: null, rec: null },
  motion: [
    { verb: "light", sfx: "beep", glow: "rec", blink: 2, hold: 500, tone: "none" },
    { verb: "pop", part: "caller", scale: 1.18, origin: "50% 100%", delay: 260 },
  ],
  pen: { 1: [10.4, 6.9], 2: [18.8, 6.2] },
};
