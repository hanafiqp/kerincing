import { solid, gloss } from "./kit.js";
const C = { base: "#0EA5E9", shade: "#0B7CB0", light: "#CDEFFC", accent: "#FFC940" };
const BODY = "M18 4 H30 A5 5 0 0 1 35 9 V39 A5 5 0 0 1 30 44 H18 A5 5 0 0 1 13 39 V9 A5 5 0 0 1 18 4 Z";
const SCREEN = `x="16" y="8" width="16" height="29" rx="3"`;
const BUBBLE = `x="18" y="12" width="12" height="6.5" rx="3"`;
// Buzz waves either side of the phone, the same in every layer.
// "glyph" has no strokes, so its arcs are filled bands.
const P = (r, a) => `${(24 + r * Math.cos((a * Math.PI) / 180)).toFixed(2)} ${(24 + r * Math.sin((a * Math.PI) / 180)).toFixed(2)}`;
const arc = (kind, r, mid, s = 20) => kind === "glyph"
  ? `<path d="M${P(r + 1.2, mid - s)} A${r + 1.2} ${r + 1.2} 0 0 1 ${P(r + 1.2, mid + s)} L${P(r - 1.2, mid + s)} A${r - 1.2} ${r - 1.2} 0 0 0 ${P(r - 1.2, mid - s)} Z"/>`
  : `<path d="M${P(r, mid - s)} A${r} ${r} 0 0 1 ${P(r, mid + s)}"/>`;
const buzz = (kind) => {
  const paint = kind === "svg" ? ` fill="none" stroke="${C.shade}" stroke-width="2.4" stroke-linecap="round"` : "";
  return `<g data-part="waveL" opacity="0"${paint}>${arc(kind, 15.5, 180)}${arc(kind, 20.5, 180)}</g>
  <g data-part="waveR" opacity="0"${paint}>${arc(kind, 15.5, 0)}${arc(kind, 20.5, 0)}</g>`;
};
export default {
  name: "smartphone", label: "Smartphone", group: "Office & tech", story: "Buzzes, screen lights with a message", color: C.base,
  body: "plastic", size: 0.5,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${buzz("svg")}
  <g data-part="phone">${solid(BODY, C)}
    <rect ${SCREEN} fill="${C.light}"/>
    <rect class="dt" x="21" y="5.6" width="6" height="1.2" rx=".6" fill="${C.shade}"/>
    <rect class="dt" x="20.5" y="40" width="7" height="1.6" rx=".8" fill="${C.light}"/>
    <g data-part="glow" opacity="0">
      <rect ${SCREEN} fill="#fff"/>
      <rect ${BUBBLE} fill="${C.accent}"/>
      <rect class="dt" x="18" y="21.5" width="9" height="1.8" rx=".9" fill="${C.light}"/>
      <rect class="dt" x="18" y="25" width="12" height="1.8" rx=".9" fill="${C.light}"/></g>
    ${gloss(17.5, 9.5, 7)}</g>
</svg>`,
  glyph: `
  ${buzz("glyph")}
  <g data-part="phone"><path d="${BODY}"/><rect class="ko" ${SCREEN}/><rect class="ko dt" x="20.5" y="40" width="7" height="1.8" rx=".9"/>
    <g data-part="glow" opacity="0"><rect ${BUBBLE}/><rect class="dt" x="18" y="22" width="10" height="2" rx="1"/></g></g>`,
  line: `
  ${buzz("line")}
  <g data-part="phone"><path class="s" d="${BODY}"/><rect class="s lt" ${SCREEN}/><path class="dt" d="M21.5 40.5 H26.5"/>
    <g data-part="glow" opacity="0"><rect class="s" ${BUBBLE}/><path class="dt" d="M19 23 H27"/></g></g>`,
  parts: { waveL: null, waveR: null, phone: null, glow: "phone" },
  motion: [
    { verb: "ring", sfx: "beep", part: "phone", pivot: [24, 24], style: "rattle", amp: 5, waves: ["waveL", "waveR"], tone: "bell", pitch: 1760 },
    { verb: "light", glow: "glow", hold: 900, tone: "none" },
  ],
  pen: { 4: [3.2, 7.4] },
};
