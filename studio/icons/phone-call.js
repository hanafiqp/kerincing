import { solid, gloss } from "./kit.js";
const C = { base: "#22C55E", shade: "#15A04A", light: "#DCFCE7" };
// Classic handset: a chunky C (earpiece cup, curved grip, mouthpiece cup) drawn upright,
// then turned 45° so the earpiece sits upper left and the cups open to the upper right.
const K = 0.97, A = -Math.PI / 4;
const R = (x, y) => {
  const dx = (x - 23.5) * K, dy = (y - 24) * K;
  return `${(22.5 + dx * Math.cos(A) - dy * Math.sin(A)).toFixed(2)} ${(25 + dx * Math.sin(A) + dy * Math.cos(A)).toFixed(2)}`;
};
const r4 = (4 * K).toFixed(2);
const HANDSET = `M${R(20, 6)} L${R(31, 6)} A${r4} ${r4} 0 0 1 ${R(35, 10)} L${R(35, 12)} A${r4} ${r4} 0 0 1 ${R(31, 16)} L${R(24.5, 16)}
  C${R(21.8, 16)} ${R(20.8, 18)} ${R(20.8, 21)} L${R(20.8, 27)} C${R(20.8, 30)} ${R(21.8, 32)} ${R(24.5, 32)} L${R(31, 32)}
  A${r4} ${r4} 0 0 1 ${R(35, 36)} L${R(35, 38)} A${r4} ${r4} 0 0 1 ${R(31, 42)} L${R(20, 42)}
  C${R(15, 42)} ${R(12, 37)} ${R(12, 30)} L${R(12, 18)} C${R(12, 11)} ${R(15, 6)} ${R(20, 6)} Z`;
// Two call waves beyond the cup tips, centred on the handset's opening.
const W = [25.5, 22.5];
const P = (r, a) => `${(W[0] + r * Math.cos((a * Math.PI) / 180)).toFixed(2)} ${(W[1] + r * Math.sin((a * Math.PI) / 180)).toFixed(2)}`;
const arc = (kind, r, part) => {
  const tag = ` data-part="${part}" opacity="0"`;
  if (kind === "glyph") return `<path${tag} d="M${P(r + 1.3, -78)} A${r + 1.3} ${r + 1.3} 0 0 1 ${P(r + 1.3, -12)} L${P(r - 1.3, -12)} A${r - 1.3} ${r - 1.3} 0 0 0 ${P(r - 1.3, -78)} Z"/>`;
  const paint = kind === "svg" ? ` fill="none" stroke="${C.shade}" stroke-width="2.6" stroke-linecap="round"` : "";
  return `<path${tag} d="M${P(r, -78)} A${r} ${r} 0 0 1 ${P(r, -12)}"${paint}/>`;
};
const waves = (kind) => arc(kind, 11.5, "w1") + arc(kind, 16.5, "w2");
export default {
  name: "phone-call", label: "Phone call", group: "Communication", story: "Handset rattles, call waves ring out", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${waves("svg")}
  <g data-part="handset">${solid(HANDSET, C, 1.6)}
    <path class="hl" d="M${R(15.2, 30)} L${R(15.2, 19)}" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width="2" stroke-linecap="round"/></g>
</svg>`,
  glyph: `
  ${waves("glyph")}
  <g data-part="handset"><path d="${HANDSET}"/></g>`,
  line: `
  ${waves("line")}
  <g data-part="handset"><path class="s" d="${HANDSET}"/></g>`,
  parts: { w1: null, w2: null, handset: null },
  motion: [
    { verb: "ring", sfx: "phone-ring", part: "handset", pivot: [22.5, 25], style: "rattle", amp: 7, tone: "phone" },
    { verb: "light", sfx: "none", sequence: ["w1", "w2"], fill: true, hold: 420, tone: "none" },
  ],
  pen: { 2: [72.8, 7.4] },
};
