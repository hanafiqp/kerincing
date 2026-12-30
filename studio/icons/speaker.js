import { solid, gloss } from "./kit.js";
const C = { base: "#F5B000", shade: "#C98A00", light: "#FFF0C2" };
// Tall speaker box: small tweeter on top, big woofer below that thumps to the beat.
const BODY = "M16 4 H32 A5 5 0 0 1 37 9 V39 A5 5 0 0 1 32 44 H16 A5 5 0 0 1 11 39 V9 A5 5 0 0 1 16 4 Z";
const TWEET = `cx="24" cy="13.5" r="4.2"`;
const WOOF = `cx="24" cy="30" r="8.5"`;
const CAP = `cx="24" cy="30" r="3.2"`;
// Sound waves beside the woofer, the same in every layer ("glyph" has no strokes: filled bands).
const P = (r, a) => `${(24 + r * Math.cos((a * Math.PI) / 180)).toFixed(2)} ${(30 + r * Math.sin((a * Math.PI) / 180)).toFixed(2)}`;
const arc = (kind, r, mid, s = 20) => kind === "glyph"
  ? `<path d="M${P(r + 1.2, mid - s)} A${r + 1.2} ${r + 1.2} 0 0 1 ${P(r + 1.2, mid + s)} L${P(r - 1.2, mid + s)} A${r - 1.2} ${r - 1.2} 0 0 0 ${P(r - 1.2, mid - s)} Z"/>`
  : `<path d="M${P(r, mid - s)} A${r} ${r} 0 0 1 ${P(r, mid + s)}"/>`;
const sound = (kind) => {
  const paint = kind === "svg" ? ` fill="none" stroke="${C.shade}" stroke-width="2.4" stroke-linecap="round"` : "";
  return `<g data-part="waveL" opacity="0"${paint}>${arc(kind, 16, 180)}${arc(kind, 20.5, 180)}</g>
  <g data-part="waveR" opacity="0"${paint}>${arc(kind, 16, 0)}${arc(kind, 20.5, 0)}</g>`;
};
export default {
  name: "speaker", label: "Speaker", group: "Devices", story: "Woofer thumps, music rolls out", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${sound("svg")}
  <g data-part="box">${solid(BODY, C)}
    <circle ${TWEET} fill="${C.light}"/><circle class="dt" cx="24" cy="13.5" r="1.6" fill="${C.shade}"/>
    <g data-part="cone"><circle ${WOOF} fill="${C.light}"/><circle ${CAP} fill="${C.shade}"/></g>
    ${gloss(14, 6, 6)}</g>
</svg>`,
  glyph: `
  ${sound("glyph")}
  <g data-part="box"><path d="${BODY}"/><circle class="ko" ${TWEET}/>
    <g data-part="cone"><circle class="ko" ${WOOF}/><circle ${CAP}/></g></g>`,
  line: `
  ${sound("line")}
  <g data-part="box"><path class="s" d="${BODY}"/><circle class="s lt" ${TWEET}/>
    <g data-part="cone"><circle class="s lt" ${WOOF}/><circle class="s" ${CAP}/></g></g>`,
  parts: { waveL: null, waveR: null, box: null, cone: "box" },
  motion: [
    { verb: "ring", sfx: "music", part: "box", pivot: [24, 44], style: "rattle", amp: 2.5, waves: ["waveL", "waveR"] },
    { verb: "pop", part: "cone", scale: 1.14, beats: 4, gap: 60, tone: "none" },
  ],
  pen: { 4: [25.4, 7.4] },
};
