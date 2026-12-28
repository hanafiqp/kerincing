import { solid, gloss } from "./kit.js";
const C = { base: "#DB2777", shade: "#A8175A", light: "#FCE0EE", led: "#7CF2B0" };
const BOX = "M9 28 H39 A4 4 0 0 1 43 32 V36 A4 4 0 0 1 39 40 H9 A4 4 0 0 1 5 36 V32 A4 4 0 0 1 9 28 Z";
// Signal: a dot, then arcs (±45°) around (24, 23). Each level holds the ones below it.
const P = (r, a) => `${(24 + r * Math.cos((a * Math.PI) / 180)).toFixed(2)} ${(23 + r * Math.sin((a * Math.PI) / 180)).toFixed(2)}`;
const arc = (kind, r) => kind === "glyph"
  ? `<path d="M${P(r + 1.3, 225)} A${r + 1.3} ${r + 1.3} 0 0 1 ${P(r + 1.3, 315)} L${P(r - 1.3, 315)} A${r - 1.3} ${r - 1.3} 0 0 0 ${P(r - 1.3, 225)} Z"/>`
  : `<path d="M${P(r, 225)} A${r} ${r} 0 0 1 ${P(r, 315)}"${kind === "svg" ? ` fill="none" stroke="${C.base}" stroke-width="2.6" stroke-linecap="round"` : ""}/>`;
const dot = (kind) => `<circle${kind === "line" ? ' class="dot"' : ""} cx="24" cy="23" r="2.2"${kind === "svg" ? ` fill="${C.base}"` : ""}/>`;
const signal = (kind) => [
  dot(kind), dot(kind) + arc(kind, 7), dot(kind) + arc(kind, 7) + arc(kind, 12.6),
].map((m, i) => `<g data-part="sig${i + 1}" opacity="0">${m}</g>`).join("\n  ");
export default {
  name: "wifi-router", label: "Wi-Fi router", group: "Office & tech", story: "Signal waves pulse out", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <rect x="9" y="8" width="3" height="22" rx="1.5" fill="${C.shade}"/><rect x="36" y="8" width="3" height="22" rx="1.5" fill="${C.shade}"/>
  <g class="dt" opacity=".25">${dot("svg")}${arc("svg", 7)}${arc("svg", 12.6)}</g>
  ${signal("svg")}
  ${solid(BOX, C)}${gloss(9, 30, 10)}
  <circle class="dt" cx="29" cy="34.5" r="1.1" fill="${C.led}"/><circle class="dt" cx="33" cy="34.5" r="1.1" fill="${C.led}"/><circle class="dt" cx="37" cy="34.5" r="1.1" fill="${C.light}"/>
</svg>`,
  glyph: `
  <rect x="9" y="8" width="3" height="22" rx="1.5"/><rect x="36" y="8" width="3" height="22" rx="1.5"/>
  ${signal("glyph")}
  <path d="${BOX}"/><circle class="ko dt" cx="30" cy="34" r="1.3"/><circle class="ko dt" cx="35" cy="34" r="1.3"/>`,
  line: `
  <path d="M10.5 9.5 V28 M37.5 9.5 V28"/>
  ${signal("line")}
  <path class="s" d="${BOX}"/><circle class="dot dt" cx="30" cy="34" r="1.1"/><circle class="dot dt" cx="35" cy="34" r="1.1"/>`,
  parts: { sig1: null, sig2: null, sig3: null },
  motion: [{ verb: "light", sequence: ["sig1", "sig2", "sig3"], hold: 700, tone: "none" }],
};
