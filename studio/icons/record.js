import { solid, gloss } from "./kit.js";
const C = { base: "#FF3B5C", shade: "#D61F42", light: "#FFDDE3" };
const disc = (cx, cy, r) => `M${cx - r} ${cy} A${r} ${r} 0 1 0 ${cx + r} ${cy} A${r} ${r} 0 1 0 ${cx - r} ${cy} Z`;
// Same circle drawn the other way round: inside another disc it cuts a hole (nonzero fill).
const hole = (cx, cy, r) => `M${cx - r} ${cy} A${r} ${r} 0 1 1 ${cx + r} ${cy} A${r} ${r} 0 1 1 ${cx - r} ${cy} Z`;
// Record button: a ring with the red dot inside it.
const RING = `${disc(24, 24, 19.5)} ${hole(24, 24, 14.5)}`;
const DOT = disc(24, 24, 9.5);
export default {
  name: "record", label: "Record", group: "Media controls", story: "Red dot pulses: recording", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(RING, C, 1.6)}
  <g data-part="dot">${solid(DOT, C, 1.4)}
    <path class="hl" d="M18.5 22.5 A6 6 0 0 1 22.5 18.5" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="2" stroke-linecap="round"/></g>
</svg>`,
  glyph: `
  <path d="${RING}"/>
  <path data-part="dot" d="${DOT}"/>`,
  line: `
  <path class="s" d="${RING}"/>
  <path data-part="dot" class="s" d="${DOT}"/>`,
  parts: { dot: null },
  motion: [{ verb: "pop", sfx: "ping", part: "dot", scale: 1.25, beats: 2, gap: 160 }],
};
