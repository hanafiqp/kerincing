import { solid, gloss } from "./kit.js";
const C = { base: "#FB923C", shade: "#D9711C", light: "#FFE7D1", pad: "#FFF3E4", rubber: "#5B6680" };
// An underarm crutch leaning on a slant: padded top, two rails that meet in one leg,
// a hand grip across it, a rubber foot. It rocks on its foot like a step and taps down.
const TILT = "rotate(32 24 24)";
const FRAME = "M17 8 H31 L27.5 33 V39.5 H20.5 V33 Z";
// The long gap between the two side rails: it is what makes it read as a crutch, not a pin.
const HOLE = "M20.4 11 H27.6 L25.6 26 H22.4 Z";
const PAD = `x="15" y="3" width="18" height="6" rx="3"`;
const GRIP = `x="15.5" y="17.5" width="17" height="4.5" rx="2.25"`;
const FOOT = `x="20" y="38.5" width="8" height="5.5" rx="2.5"`;
export default {
  name: "crutch", label: "Crutch", group: "Health", story: "Crutch rocks a step and taps", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g transform="${TILT}"><g data-part="crutch">
    ${solid(FRAME, C, 1.2)}
    <path d="${HOLE}" fill="${C.light}"/>
    <rect ${FOOT} fill="${C.rubber}"/>
    <rect ${GRIP} fill="${C.pad}"/>
    <rect ${PAD} fill="${C.pad}"/><rect class="sh" x="15" y="7" width="18" height="2" rx="1" fill="${C.light}"/>
    <circle class="dt" cx="24" cy="35.5" r="1.1" fill="${C.shade}"/>
    ${gloss(22.5, 31, 2)}</g></g>
</svg>`,
  glyph: `
  <g transform="${TILT}"><g data-part="crutch"><path d="${FRAME}"/><path class="ko" d="${HOLE}"/>
    <rect class="gap" ${FOOT}/><rect ${FOOT}/><rect class="gap" ${GRIP}/><rect ${GRIP}/><rect class="gap" ${PAD}/><rect ${PAD}/></g></g>`,
  line: `
  <g transform="${TILT}"><g data-part="crutch"><path class="s" d="${FRAME}"/><path class="s lt" d="${HOLE}"/>
    <rect class="s" ${FOOT}/><rect class="s lt" ${GRIP}/><rect class="s lt" ${PAD}/></g></g>`,
  parts: { crutch: null },
  motion: [{ verb: "ring", part: "crutch", pivot: [24, 44], style: "swing", amp: 10, cycles: 1, tone: "tick" }],
};
