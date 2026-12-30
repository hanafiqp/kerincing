import { solid, gloss } from "./kit.js";
const C = { base: "#8B5CF6", shade: "#6D3FD6", light: "#E9DEFF", key: "#FF9F1C", keyShade: "#D97C06" };
const PAPER = { base: "#FFF4D9", shade: "#E3CF9F" };
// Adding machine: a key is pressed and the torn paper tape rolls up out of the slot on its top left.
const BODY = "M10 18 H38 A4 4 0 0 1 42 22 V40 A4 4 0 0 1 38 44 H10 A4 4 0 0 1 6 40 V22 A4 4 0 0 1 10 18 Z";
const TAPE = "M13 7.5 L15.5 5.5 L18 7.5 L20.5 5.5 L23 7.5 L25.5 5.5 L28 7.5 V24 H13 Z";
const DISPLAY = `x="10" y="22" width="28" height="6" rx="2"`;
const KEY = `x="30" y="32" width="8" height="8" rx="2.2"`;
const keys = [[10.5, 32], [16.5, 32], [22.5, 32], [10.5, 37], [16.5, 37], [22.5, 37]].map(([x, y]) => `<rect class="dt" x="${x}" y="${y}" width="4" height="2.8" rx="1.2" fill="${C.light}" opacity=".85"/>`).join("");
export default {
  name: "calculator-receipt", label: "Adding machine", group: "Payments", story: "Key pressed, the tape rolls up", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="tape">${solid(TAPE, PAPER, 0.8)}
    <rect x="16" y="11" width="9" height="2" rx="1" fill="${PAPER.shade}"/><rect class="dt" x="16" y="14.6" width="5" height="1.6" rx=".8" fill="${PAPER.shade}"/></g>
  ${solid(BODY, C, 1.5)}
  <rect x="11" y="18" width="19" height="1.8" rx=".9" fill="${C.shade}"/>
  <rect ${DISPLAY} fill="${C.light}"/>
  ${keys}
  <g data-part="key"><rect ${KEY} fill="${C.key}"/><rect class="dt" x="32.2" y="35.3" width="3.6" height="1.4" rx=".7" fill="${C.keyShade}"/></g>
  ${gloss(12, 29.6, 6)}
</svg>`,
  glyph: `
  <g data-part="tape"><path d="${TAPE}"/><rect class="ko" x="16" y="11" width="9" height="2.2" rx="1.1"/></g>
  <path class="gap" d="${BODY}"/><path d="${BODY}"/>
  <rect class="ko" ${DISPLAY}/>
  ${[[10.5, 32], [16.5, 32], [22.5, 32], [10.5, 37], [16.5, 37], [22.5, 37]].map(([x, y]) => `<rect class="ko dt" x="${x}" y="${y}" width="4" height="2.8" rx="1.2"/>`).join("")}
  <g data-part="key"><rect class="ko" ${KEY}/></g>`,
  line: `
  <g data-part="tape"><path class="s lt" d="${TAPE}"/><path d="M17 12 H24"/></g>
  <path class="s" d="${BODY}"/>
  <rect class="s lt" ${DISPLAY}/>
  <path class="dt" d="M11 33.5 H25 M11 38.5 H25"/>
  <g data-part="key"><rect class="s" ${KEY}/></g>`,
  parts: { tape: null, key: null },
  motion: [
    { verb: "press", part: "key", depth: 1.4 },
    { verb: "slide", part: "tape", by: [0, -3.5], hold: 520, material: "zip", delay: 110 },
  ],
  pen: { 2: [33.2, 7.4], 3: "M11.3 25 L36.7 25" },
};
