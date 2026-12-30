import { solid, gloss } from "./kit.js";
const C = { base: "#FACC15", shade: "#D4A20A", light: "#FFF4C2", mark: "#5A3E00" };
// A warning sign: a rounded yellow triangle with an exclamation mark.
// The sign wobbles on its base and the mark pops twice with an alert beep.
const SIGN = "M21.4 6.6 A3 3 0 0 1 26.6 6.6 L43.6 37.4 A3 3 0 0 1 41 42 H7 A3 3 0 0 1 4.4 37.4 Z";
const BAR = `x="22" y="16" width="4" height="13" rx="2"`;
export default {
  name: "warning-triangle", label: "Warning", group: "Security", story: "Sign wobbles, alert mark beeps", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="sign">${solid(SIGN, C, 1.8)}
    ${gloss(19, 12, 4)}
    <g data-part="mark"><rect ${BAR} fill="${C.mark}"/><circle cx="24" cy="34.5" r="2.4" fill="${C.mark}"/></g></g>
</svg>`,
  glyph: `
  <g data-part="sign"><path d="${SIGN}"/>
    <g data-part="mark"><rect class="ko" ${BAR}/><circle class="ko" cx="24" cy="34.5" r="2.4"/></g></g>`,
  line: `
  <g data-part="sign"><path class="s" d="${SIGN}"/>
    <g data-part="mark"><path d="M24 17.5 V27.5"/><circle class="dot" cx="24" cy="34" r="2"/></g></g>`,
  parts: { sign: null, mark: "sign" },
  motion: [
    { verb: "ring", part: "sign", pivot: [24, 42], style: "swing", amp: 7, cycles: 2, tone: "none" },
    { verb: "pop", sfx: "beep", part: "mark", scale: 1.3, beats: 2, gap: 40 },
  ],
  pen: { 0: [15.2, 7.4] },
};
