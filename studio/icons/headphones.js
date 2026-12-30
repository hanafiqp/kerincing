import { solid, gloss } from "./kit.js";
const C = { base: "#C026D3", shade: "#911BA0", light: "#F5C8FA" };
// Headband: a tall arch whose ends tuck under the ear cups.
const BAND = "M10 28 A14 21 0 0 1 38 28 H34.5 A10.5 17.5 0 0 0 13.5 28 Z";
const CUP = (x) => `M${x + 4} 25 H${x + 6} A4 4 0 0 1 ${x + 10} 29 V40 A4 4 0 0 1 ${x + 6} 44 H${x + 4} A4 4 0 0 1 ${x} 40 V29 A4 4 0 0 1 ${x + 4} 25 Z`;
// Sound waves beside the cups, the same in every layer ("glyph" has no strokes: filled bands).
const P = (r, a) => `${(24 + r * Math.cos((a * Math.PI) / 180)).toFixed(2)} ${(34.5 + r * Math.sin((a * Math.PI) / 180)).toFixed(2)}`;
const arc = (kind, r, mid, s = 20) => kind === "glyph"
  ? `<path d="M${P(r + 1.2, mid - s)} A${r + 1.2} ${r + 1.2} 0 0 1 ${P(r + 1.2, mid + s)} L${P(r - 1.2, mid + s)} A${r - 1.2} ${r - 1.2} 0 0 0 ${P(r - 1.2, mid - s)} Z"/>`
  : `<path d="M${P(r, mid - s)} A${r} ${r} 0 0 1 ${P(r, mid + s)}"/>`;
const music = (kind) => {
  const paint = kind === "svg" ? ` fill="none" stroke="${C.shade}" stroke-width="2.4" stroke-linecap="round"` : "";
  return `<g data-part="waveL" opacity="0"${paint}>${arc(kind, 18, 180)}${arc(kind, 22.5, 180)}</g>
  <g data-part="waveR" opacity="0"${paint}>${arc(kind, 18, 0)}${arc(kind, 22.5, 0)}</g>`;
};
export default {
  name: "headphones", label: "Headphones", group: "Office & tech", story: "Bob to the beat, sound flows out", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${music("svg")}
  <g data-part="phones">
    ${solid(BAND, C, 1.4)}
    <rect class="dt" x="19" y="28" width="2.4" height="13" rx="1.2" fill="${C.shade}"/>
    <rect class="dt" x="26.6" y="28" width="2.4" height="13" rx="1.2" fill="${C.shade}"/>
    ${solid(CUP(10), C)}${solid(CUP(28), C)}
    <circle class="dt" cx="15" cy="34.5" r="1.8" fill="${C.light}"/><circle class="dt" cx="33" cy="34.5" r="1.8" fill="${C.light}"/>
    ${gloss(17, 9.5, 6)}</g>
</svg>`,
  glyph: `
  ${music("glyph")}
  <g data-part="phones"><path d="${BAND}"/>
    <path class="gap" d="${CUP(10)}"/><path d="${CUP(10)}"/><path class="gap" d="${CUP(28)}"/><path d="${CUP(28)}"/>
    <circle class="ko dt" cx="15" cy="34.5" r="1.8"/><circle class="ko dt" cx="33" cy="34.5" r="1.8"/></g>`,
  line: `
  ${music("line")}
  <g data-part="phones"><path class="s" d="${BAND}"/><path class="s" d="${CUP(10)}"/><path class="s" d="${CUP(28)}"/>
    <circle class="dot dt" cx="15" cy="34.5" r="1.2"/><circle class="dot dt" cx="33" cy="34.5" r="1.2"/></g>`,
  parts: { waveL: null, waveR: null, phones: null },
  motion: [{ verb: "ring", sfx: "music", part: "phones", pivot: [24, 7], style: "swing", amp: 6, cycles: 3, waves: ["waveL", "waveR"], pitch: 659 }],
  pen: { 4: "M11.72 26.97 L12.39 22.97 Q12.92 19.78 14.29 16.84 L15.05 15.2 Q15.65 13.91 16.56 12.81 L16.65 12.7 Q17.47 11.71 18.47 10.91 L18.5 10.88 Q19.47 10.11 20.6 9.6 L20.68 9.56 Q21.73 9.08 22.86 8.92 Q24 8.75 25.14 8.92 Q26.27 9.08 27.32 9.56 L27.4 9.6 Q28.53 10.11 29.5 10.88 L29.53 10.91 Q30.53 11.71 31.35 12.7 L31.44 12.81 Q32.35 13.91 32.95 15.2 L33.71 16.84 Q35.08 19.78 35.61 22.97 L36.28 26.97", 5: [9.8, 6.2], 6: [11.6, 6.2] },
};
