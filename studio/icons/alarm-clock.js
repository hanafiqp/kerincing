import { solid } from "./kit.js";
const C = { base: "#FF6B6B", shade: "#D94848", light: "#FFE6E1", hand: "#7A1E1E" };
const disc = (cx, cy, r) => `M${cx - r} ${cy} A${r} ${r} 0 1 0 ${cx + r} ${cy} A${r} ${r} 0 1 0 ${cx - r} ${cy} Z`;
const BODY = disc(24, 25.5, 14), FACE = disc(24, 25.5, 10.5);
// A bell dome, drawn upright at the origin, then placed on the rim.
const DOME = "M-6 1 A6 6 0 0 1 6 1 A1 1 0 0 1 5 2 H-5 A1 1 0 0 1 -6 1 Z";
const BELL_L = `transform="translate(15.4 14.6) rotate(-38)"`, BELL_R = `transform="translate(32.6 14.6) rotate(38)"`;
const FEET = "M14.6 34.4 L18.6 36.8 L15.2 42.6 A1.6 1.6 0 0 1 12.4 41.2 Z M33.4 34.4 L29.4 36.8 L32.8 42.6 A1.6 1.6 0 0 0 35.6 41.2 Z";
const HANDS = "M22.8 25.5 V18.8 A1.2 1.2 0 0 1 25.2 18.8 V24.3 H29 A1.2 1.2 0 0 1 29 26.7 H24 A1.2 1.2 0 0 1 22.8 25.5 Z";
// The clock is drawn at 1/1.1 size and scaled up round its middle.
const GROW = `transform="translate(24 26) scale(1.1) translate(-24 -26)"`;
// Ring waves either side, the same in every layer ("glyph" has no strokes: filled bands).
const P = (r, a) => `${(24 + r * Math.cos((a * Math.PI) / 180)).toFixed(2)} ${(28 + r * Math.sin((a * Math.PI) / 180)).toFixed(2)}`;
const arc = (kind, r, mid, s = 20) => kind === "glyph"
  ? `<path d="M${P(r + 1.2, mid - s)} A${r + 1.2} ${r + 1.2} 0 0 1 ${P(r + 1.2, mid + s)} L${P(r - 1.2, mid + s)} A${r - 1.2} ${r - 1.2} 0 0 0 ${P(r - 1.2, mid - s)} Z"/>`
  : `<path d="M${P(r, mid - s)} A${r} ${r} 0 0 1 ${P(r, mid + s)}"/>`;
const ringing = (kind) => {
  const paint = kind === "svg" ? ` fill="none" stroke="${C.shade}" stroke-width="2.4" stroke-linecap="round"` : "";
  return `<g data-part="waveL" opacity="0"${paint}>${arc(kind, 19, 180)}${arc(kind, 23.5, 180)}</g>
  <g data-part="waveR" opacity="0"${paint}>${arc(kind, 19, 0)}${arc(kind, 23.5, 0)}</g>`;
};
export default {
  name: "alarm-clock", label: "Alarm clock", group: "Office & tech", story: "Rattles and rings: wake up!", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${ringing("svg")}
  <g data-part="clock"><g ${GROW}>
    <path d="${FEET}" fill="${C.shade}"/>
    <path class="dt" d="M24 11.5 V8.5 M21 8 H27" fill="none" stroke="${C.shade}" stroke-width="2" stroke-linecap="round"/>
    <g ${BELL_L}>${solid(DOME, C, 1.2)}</g>
    <g ${BELL_R}>${solid(DOME, C, 1.2)}</g>
    ${solid(BODY, C)}
    <path d="${FACE}" fill="${C.light}"/>
    <path d="${HANDS}" fill="${C.hand}"/>
    <path class="hl" d="M13.8 22 A10.5 10.5 0 0 1 19 15.5" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="2" stroke-linecap="round"/></g></g>
</svg>`,
  glyph: `
  ${ringing("glyph")}
  <g data-part="clock"><g ${GROW}>
    <path d="${FEET}"/><rect class="dt" x="20.5" y="7.5" width="7" height="2" rx="1"/><rect class="dt" x="23" y="8" width="2" height="4" rx="1"/>
    <g ${BELL_L}><path d="${DOME}"/></g><g ${BELL_R}><path d="${DOME}"/></g>
    <path class="gap" d="${BODY}"/><path d="${BODY}"/><path class="ko" d="${FACE}"/><path d="${HANDS}"/></g></g>`,
  line: `
  ${ringing("line")}
  <g data-part="clock"><g ${GROW}>
    <path d="M15.8 37 L13.6 41.6 M32.2 37 L34.4 41.6"/><path class="dt" d="M24 11 V8.5 M21.5 8.5 H26.5"/>
    <g ${BELL_L}><path class="s" d="${DOME}"/></g><g ${BELL_R}><path class="s" d="${DOME}"/></g>
    <path class="s" d="${BODY}"/><path class="s lt" d="${FACE}"/><path d="M24 19.5 V25.5 H28.5"/></g></g>`,
  parts: { waveL: null, waveR: null, clock: null },
  motion: [{ verb: "ring", sfx: "phone-ring", part: "clock", pivot: [24, 44], style: "rattle", amp: 6, waves: ["waveL", "waveR"], tone: "phone" }],
  pen: { 8: [37.4, 6.4], 9: 0 },
};
