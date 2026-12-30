import { solid, gloss } from "./kit.js";
const C = { base: "#FACC15", shade: "#D4A70A", light: "#FFF7D1", accent: "#FB7A3C", accentShade: "#D9581E" };
// Walkie-talkie: a tall rounded body, an antenna on top right, a speaker grille, a talk button on the left side.
const BODY = "M18 14 H31 A5 5 0 0 1 36 19 V39 A5 5 0 0 1 31 44 H18 A5 5 0 0 1 13 39 V19 A5 5 0 0 1 18 14 Z";
const ANT = `x="27.5" y="4" width="4.6" height="12" rx="2.3"`;
const KNOB = `x="16.5" y="9.5" width="5" height="6" rx="1.6"`;
const GRILLE = `x="17" y="19" width="15" height="12" rx="3"`;
const PTT = `x="9.5" y="21" width="5" height="10" rx="2.2"`;
const P = (r, a) => `${(29.8 + r * Math.cos((a * Math.PI) / 180)).toFixed(2)} ${(8 + r * Math.sin((a * Math.PI) / 180)).toFixed(2)}`;
const arc = (kind, r, part) => {
  const tag = ` data-part="${part}" opacity="0"`;
  if (kind === "glyph") return `<path${tag} d="M${P(r + 1.3, -50)} A${r + 1.3} ${r + 1.3} 0 0 1 ${P(r + 1.3, 30)} L${P(r - 1.3, 30)} A${r - 1.3} ${r - 1.3} 0 0 0 ${P(r - 1.3, -50)} Z"/>`;
  const paint = kind === "svg" ? ` fill="none" stroke="${C.accentShade}" stroke-width="2.6" stroke-linecap="round"` : "";
  return `<path${tag} d="M${P(r, -50)} A${r} ${r} 0 0 1 ${P(r, 30)}"${paint}/>`;
};
const waves = (kind) => arc(kind, 7, "w1") + arc(kind, 11.5, "w2");
export default {
  name: "walkie-talkie", label: "Walkie-talkie", group: "Communication", story: "Talk button clicks, radio chirps waves out", color: C.base, accent: C.accent,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${waves("svg")}
  <g data-part="radio">
    <rect ${ANT} fill="${C.accentShade}"/>
    <rect ${KNOB} fill="${C.shade}"/>
    <g data-part="ptt"><rect ${PTT} fill="${C.accent}"/></g>
    ${solid(BODY, C)}
    <rect ${GRILLE} fill="${C.light}"/>
    ${[22.5, 25.5, 28.5].map((y) => `<rect class="dt" x="20" y="${y - 0.6}" width="9" height="1.2" rx=".6" fill="${C.shade}"/>`).join("")}
    <circle cx="24.5" cy="37" r="3" fill="${C.shade}"/>
    ${gloss(17, 16, 7)}</g>
</svg>`,
  glyph: `
  ${waves("glyph")}
  <g data-part="radio">
    <rect ${ANT}/><rect ${KNOB}/>
    <g data-part="ptt"><rect ${PTT}/></g>
    <path class="gap" d="${BODY}"/><path d="${BODY}"/>
    <rect class="ko" ${GRILLE}/><rect x="20" y="24" width="9" height="2" rx="1"/>
    <circle class="ko" cx="24.5" cy="37" r="2.8"/></g>`,
  line: `
  ${waves("line")}
  <g data-part="radio">
    <rect class="s ac" ${ANT}/><rect class="s" ${KNOB}/>
    <g data-part="ptt"><rect class="s ac" ${PTT}/></g>
    <path class="s" d="${BODY}"/>
    <rect class="s lt" ${GRILLE}/><path d="M20.5 25 H28.5"/>
    <circle class="dot" cx="24.5" cy="37" r="1.6"/></g>`,
  parts: { w1: null, w2: null, radio: null, ptt: "radio" },
  motion: [
    { verb: "press", part: "ptt", hinge: [14, 31], angle: 10, hold: 900 },
    { verb: "ring", sfx: "beep", part: "radio", pivot: [24.5, 44], style: "rattle", amp: 2.5, tone: "none", delay: 120 },
    { verb: "light", sfx: "none", sequence: ["w1", "w2"], fill: true, hold: 420, tone: "none", delay: 160 },
  ],
  pen: { 2: "M29.8 5.3 L29.8 14.7", 4: "M12 22.3 L12 29.7", 5: [22.4, 6.9] },
};
