import { solid, gloss } from "./kit.js";
const C = { base: "#4C7DFF", shade: "#2F5BD6", light: "#FFF3E0" };
// Boombox from the front: a carry handle on top, two big speakers either side of a small tape deck.
// The speakers thump to the beat.
const BODY = "M8 15 H40 A4 4 0 0 1 44 19 V36 A4 4 0 0 1 40 40 H8 A4 4 0 0 1 4 36 V19 A4 4 0 0 1 8 15 Z";
const HANDLE = "M10.5 15 V11 A3 3 0 0 1 13.5 8 H34.5 A3 3 0 0 1 37.5 11 V15";
const disc = (cx, cy, r) => `M${cx - r} ${cy} A${r} ${r} 0 1 0 ${cx + r} ${cy} A${r} ${r} 0 1 0 ${cx - r} ${cy} Z`;
const SP = [[14, 28.5], [34, 28.5]];
const speaker = (layer, i) => {
  const [x, y] = SP[i], name = i ? "speakerR" : "speakerL";
  if (layer === "svg") return `<g data-part="${name}"><path d="${disc(x, y, 6.5)}" fill="${C.light}"/><path d="${disc(x, y, 3)}" fill="${C.base}"/><circle cx="${x}" cy="${y}" r="1.1" fill="${C.shade}"/></g>`;
  if (layer === "glyph") return `<g data-part="${name}"><path class="ko" d="${disc(x, y, 6.5)}"/><path d="${disc(x, y, 3)}"/></g>`;
  return `<g data-part="${name}"><path class="s lt" d="${disc(x, y, 6.5)}"/><path class="s" d="${disc(x, y, 3)}"/></g>`;
};
export default {
  name: "boombox", label: "Boombox", group: "Music", story: "Speakers thump to the beat", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <path d="${HANDLE}" fill="none" stroke="${C.shade}" stroke-width="3" stroke-linecap="round"/>
  ${solid(BODY, C, 1.6)}
  <rect class="dt" x="21.5" y="22" width="5" height="12" rx="1.2" fill="${C.shade}"/>
  <rect class="dt" x="8" y="17" width="4" height="1.6" rx=".8" fill="${C.light}"/><rect class="dt" x="36" y="17" width="4" height="1.6" rx=".8" fill="${C.light}"/>
  ${speaker("svg", 0)}${speaker("svg", 1)}
  ${gloss(16, 16.6, 16)}
</svg>`,
  glyph: `
  <path d="${HANDLE} H13.5 V11 H34.5 V15 H10.5 Z" fill-rule="evenodd"/>
  <path d="${BODY}"/><rect class="ko" x="22.5" y="23" width="3" height="10" rx="1.5"/>
  ${speaker("glyph", 0)}${speaker("glyph", 1)}`,
  line: `
  <path d="${HANDLE}"/><path class="s" d="${BODY}"/>
  ${speaker("line", 0)}${speaker("line", 1)}`,
  parts: { speakerL: null, speakerR: null },
  motion: [
    { verb: "pop", sfx: "music", part: "speakerL", scale: 1.14, beats: 3, gap: 130 },
    { verb: "pop", sfx: "none", part: "speakerR", scale: 1.14, beats: 3, gap: 130 },
  ],
  pen: { 1: [39.8, 7.4] },
};
