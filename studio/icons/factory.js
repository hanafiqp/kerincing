import { solid, gloss } from "./kit.js";
const C = { base: "#F07A3A", shade: "#C8571C", light: "#FFE3CF", stack: "#D9622A", smoke: "#E9EDF3" };
// Saw-tooth roof hall with a tall chimney behind it; a puff of smoke rises from the stack.
const STACK = "M35.5 11 H39.5 A1.5 1.5 0 0 1 41 12.5 V44 H34 V12.5 A1.5 1.5 0 0 1 35.5 11 Z";
const BODY = "M5 44 V26.5 L15.7 20 V26.5 L26.3 20 V26.5 L37 20 V44 Z";
const BAND = `x="8.5" y="30.5" width="25" height="6.5" rx="1.8"`;
const PUFF = `cx="38" cy="7.4" rx="4.6" ry="2.9"`;
export default {
  name: "factory", label: "Factory", group: "Buildings", story: "Machines rumble, smoke puffs from the stack", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(STACK, { base: C.stack, shade: C.shade }, 1.2)}
  <rect class="dt" x="34" y="14" width="7" height="2" fill="${C.light}" opacity=".7"/>
  ${solid(BODY, C, 1.4)}
  <rect ${BAND} fill="${C.light}"/>
  <path class="dt" d="M16.8 30.5 V37 M25.2 30.5 V37" stroke="${C.base}" stroke-width="1.4"/>
  <g data-part="smoke" opacity="0"><ellipse data-part="puff" ${PUFF} fill="${C.smoke}"/></g>
</svg>`,
  glyph: `
  <path d="${STACK}"/><path class="gap" d="${BODY}"/><path d="${BODY}"/>
  <rect class="ko" ${BAND}/>
  <g data-part="smoke" opacity="0"><ellipse data-part="puff" ${PUFF}/></g>`,
  line: `
  <path class="s" d="${STACK}"/><path class="s" d="${BODY}"/>
  <rect class="s lt" ${BAND}/>
  <g data-part="smoke" opacity="0"><ellipse data-part="puff" class="s lt" ${PUFF}/></g>`,
  parts: { smoke: null, puff: "smoke" },
  motion: [
    { verb: "light", glow: "smoke", hold: 420, tone: "none", sfx: "engine" },
    { verb: "slide", part: "puff", by: [2, -3], hold: 700, material: "none" },
  ],
  pen: { 0: "M37.5 12.3 L37.5 42.7", 1: [39.8, 7.4], 2: "M9.8 33.75 L32.2 33.75", 3: "M41.2 6.82 L39.6 7.11 Q38 7.4 36.4 7.11 L34.8 6.82" },
};
