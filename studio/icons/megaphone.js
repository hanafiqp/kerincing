import { solid, gloss } from "./kit.js";
const C = { base: "#FF5A5F", shade: "#D63A40", light: "#FFE1E2", accent: "#FFC940", accentShade: "#D99E14" };
// Megaphone pointing right: a small back cap, a flaring cone, a cream rim at the mouth,
// a pistol handle underneath with a trigger in front of it.
const CAP = "M7 18.5 H10 V29.5 H7 A2.5 2.5 0 0 1 4.5 27 V21 A2.5 2.5 0 0 1 7 18.5 Z";
const CONE = "M9.5 18 L30.5 8.6 Q33 7.6 33 10.4 V37.6 Q33 40.4 30.5 39.4 L9.5 30 Z";
const RIM = `x="31" y="7" width="6" height="34" rx="3"`;
const HANDLE = "M13.5 28 H21 L19.6 39.5 A2.6 2.6 0 0 1 17 41.8 H15.6 A2.4 2.4 0 0 1 13.2 39.2 Z";
const TRIGGER = `x="22.4" y="31" width="3.4" height="6.5" rx="1.7"`;
// Sound waves out of the mouth, lit one after the other.
const P = (r, a) => `${(31 + r * Math.cos((a * Math.PI) / 180)).toFixed(2)} ${(24 + r * Math.sin((a * Math.PI) / 180)).toFixed(2)}`;
const arc = (kind, r, part) => {
  const tag = ` data-part="${part}" opacity="0"`;
  if (kind === "glyph") return `<path${tag} d="M${P(r + 1.3, -32)} A${r + 1.3} ${r + 1.3} 0 0 1 ${P(r + 1.3, 32)} L${P(r - 1.3, 32)} A${r - 1.3} ${r - 1.3} 0 0 0 ${P(r - 1.3, -32)} Z"/>`;
  const paint = kind === "svg" ? ` fill="none" stroke="${C.shade}" stroke-width="2.6" stroke-linecap="round"` : "";
  return `<path${tag} d="M${P(r, -32)} A${r} ${r} 0 0 1 ${P(r, 32)}"${paint}/>`;
};
const waves = (kind) => arc(kind, 9.5, "w1") + arc(kind, 13.5, "w2");
export default {
  name: "megaphone", label: "Megaphone", group: "Communication", story: "Trigger squeezed, megaphone blares waves out", color: C.base, accent: C.accent,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${waves("svg")}
  <g data-part="mega">
    ${solid(HANDLE, { base: C.accent, shade: C.accentShade }, 1.2)}
    <g data-part="trigger"><rect ${TRIGGER} fill="${C.accentShade}"/></g>
    <path d="${CAP}" fill="${C.shade}"/>
    ${solid(CONE, C, 1.6)}
    <rect ${RIM} fill="${C.light}"/><rect class="dt" x="33.5" y="10" width="2" height="28" rx="1" fill="${C.shade}" opacity=".35"/>
    ${gloss(13, 18.5, 9)}</g>
</svg>`,
  glyph: `
  ${waves("glyph")}
  <g data-part="mega">
    <path d="${HANDLE}"/>
    <rect data-part="trigger" ${TRIGGER}/>
    <path d="${CAP}"/>
    <path class="gap" d="${CONE}"/><path d="${CONE}"/>
    <rect class="gap" ${RIM}/><rect ${RIM}/><rect class="ko dt" x="33" y="11" width="2" height="26" rx="1"/></g>`,
  line: `
  ${waves("line")}
  <g data-part="mega">
    <path class="s ac" d="${HANDLE}"/>
    <rect data-part="trigger" class="s ac" ${TRIGGER}/>
    <path class="s" d="${CAP}"/>
    <path class="s" d="${CONE}"/>
    <rect class="s lt" ${RIM}/></g>`,
  parts: { w1: null, w2: null, mega: null, trigger: "mega" },
  motion: [
    { verb: "press", part: "trigger", hinge: [24, 31], angle: -18 },
    { verb: "ring", sfx: "siren", part: "mega", pivot: [17, 34], style: "rattle", amp: 3, tone: "none", delay: 120 },
    { verb: "light", sfx: "none", sequence: ["w1", "w2"], fill: true, hold: 480, tone: "none", delay: 160 },
  ],
  pen: { 5: [9.8, 6.7] },
};
