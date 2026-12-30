import { solid, gloss } from "./kit.js";
const C = { base: "#DB2777", shade: "#A8175A", light: "#FCE0EE", led: "#7CF2B0" };
const BOX = "M10 27 H38 A5 5 0 0 1 43 32 V35 A5 5 0 0 1 38 40 H10 A5 5 0 0 1 5 35 V32 A5 5 0 0 1 10 27 Z";
const ANT = (x) => `x="${x}" y="8" width="3.4" height="21" rx="1.7"`;
// Signal: a dot, then arcs (±45°) around (24, 23). One per sequence step; light's fill keeps the earlier ones lit.
const P = (r, a) => `${(24 + r * Math.cos((a * Math.PI) / 180)).toFixed(2)} ${(23 + r * Math.sin((a * Math.PI) / 180)).toFixed(2)}`;
const arc = (kind, r, part = "") => kind === "glyph"
  ? `<path${part} d="M${P(r + 1.3, 225)} A${r + 1.3} ${r + 1.3} 0 0 1 ${P(r + 1.3, 315)} L${P(r - 1.3, 315)} A${r - 1.3} ${r - 1.3} 0 0 0 ${P(r - 1.3, 225)} Z"/>`
  : `<path${part} d="M${P(r, 225)} A${r} ${r} 0 0 1 ${P(r, 315)}"${kind === "svg" ? ` fill="none" stroke="${C.base}" stroke-width="2.6" stroke-linecap="round"` : ""}/>`;
const dot = (kind, part = "") => `<circle${part}${kind === "line" ? ' class="dot"' : ""} cx="24" cy="23" r="2.2"${kind === "svg" ? ` fill="${C.base}"` : ""}/>`;
const sig = (n) => ` data-part="sig${n}" opacity="0"`;
const signal = (kind) => dot(kind, sig(1)) + arc(kind, 7, sig(2)) + arc(kind, 12.6, sig(3));
export default {
  name: "wifi-router", label: "Wi-Fi router", group: "Office & tech", story: "Signal waves pulse out", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <rect ${ANT(8.8)} fill="${C.shade}"/><rect ${ANT(35.8)} fill="${C.shade}"/>
  <g class="dt" opacity=".25">${dot("svg")}${arc("svg", 7)}${arc("svg", 12.6)}</g>
  ${signal("svg")}
  ${solid(BOX, C)}${gloss(10, 29, 10)}
  <circle class="dt" cx="29" cy="34" r="1.1" fill="${C.led}"/><circle class="dt" cx="33" cy="34" r="1.1" fill="${C.led}"/><circle class="dt" cx="37" cy="34" r="1.1" fill="${C.light}"/>
</svg>`,
  glyph: `
  <rect ${ANT(8.8)}/><rect ${ANT(35.8)}/>
  ${signal("glyph")}
  <path d="${BOX}"/><circle class="ko dt" cx="30" cy="33.5" r="1.3"/><circle class="ko dt" cx="35" cy="33.5" r="1.3"/>`,
  line: `
  <rect class="s" ${ANT(8.8)}/><rect class="s" ${ANT(35.8)}/>
  ${signal("line")}
  <path class="s" d="${BOX}"/><circle class="dot dt" cx="30" cy="33.5" r="1.1"/><circle class="dot dt" cx="35" cy="33.5" r="1.1"/>`,
  parts: { sig1: null, sig2: null, sig3: null },
  motion: [{ verb: "light", sfx: "beep", sequence: ["sig1", "sig2", "sig3"], fill: true, hold: 700, tone: "none" }],
  pen: { 0: "M10.5 9.3 L10.5 27.7", 1: "M37.5 9.3 L37.5 27.7", 5: [12.8, 6.7] },
};
