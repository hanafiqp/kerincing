import { solid, gloss } from "./kit.js";
const C = { base: "#FB923C", shade: "#D9711C", light: "#FFE7D1", pad: "#FFF3E4", rubber: "#5B6680" };
// An underarm crutch leaning a little: padded top, a wide frame that narrows into one leg,
// a hand grip across it, a rubber foot. It rocks on its foot like a step and taps down.
const TILT = "rotate(16 24 24)";
const FRAME = "M16 9 H32 L27 30 V39.5 H21 V30 Z";
const PAD = `x="14.5" y="3.5" width="19" height="6" rx="3"`;
const GRIP = `x="14.5" y="18.5" width="19" height="5" rx="2.5"`;
const FOOT = `x="20" y="38.5" width="8" height="5.5" rx="2.5"`;
export default {
  name: "crutch", label: "Crutch", group: "Health", story: "Crutch rocks a step and taps", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g transform="${TILT}"><g data-part="crutch">
    ${solid(FRAME, C, 1.2)}
    <rect ${FOOT} fill="${C.rubber}"/>
    <rect ${GRIP} fill="${C.pad}"/>
    <rect ${PAD} fill="${C.pad}"/><rect class="sh" x="14.5" y="7.5" width="19" height="2" rx="1" fill="${C.light}"/>
    <circle class="dt" cx="24" cy="33" r="1.1" fill="${C.shade}"/>
    ${gloss(22.5, 27, 2)}</g></g>
</svg>`,
  glyph: `
  <g transform="${TILT}"><g data-part="crutch"><path d="${FRAME}"/>
    <rect class="gap" ${FOOT}/><rect ${FOOT}/><rect class="gap" ${GRIP}/><rect ${GRIP}/><rect class="gap" ${PAD}/><rect ${PAD}/></g></g>`,
  line: `
  <g transform="${TILT}"><g data-part="crutch"><path class="s" d="${FRAME}"/>
    <rect class="s" ${FOOT}/><rect class="s lt" ${GRIP}/><rect class="s lt" ${PAD}/></g></g>`,
  parts: { crutch: null },
  motion: [{ verb: "ring", part: "crutch", pivot: [24, 44], style: "swing", amp: 10, cycles: 1, tone: "tick" }],
};
