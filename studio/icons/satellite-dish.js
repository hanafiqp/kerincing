import { solid, gloss } from "./kit.js";
const C = { base: "#06B6D4", shade: "#0891A8", light: "#DDF8FD", accent: "#FFB547", accentShade: "#DB8C1C" };
// Satellite dish aimed up-right: a deep bowl with its cream face, a feed arm to the receiver knob,
// a short mast on a stand. Two signal arcs come in at the knob.
const DISH = "M8.5 13.5 A19 19 0 0 0 33.5 38.5 Z";
// The bowl's open face: an ellipse along the rim, turned 45°.
const FACE = `cx="21" cy="26" rx="17.4" ry="3.6" transform="rotate(45 21 26)"`;
const ARM = "M20 25.4 L29.6 15.8 L31.4 17.6 L21.8 27.2 Z";
const KNOB = `cx="31.5" cy="15.5" r="3.2"`;
const MAST = "M14 30 H19.5 V39 H14 Z";
const STAND = "M11 38.5 H22.5 A2.5 2.5 0 0 1 25 41 V42 A2 2 0 0 1 23 44 H10.5 A2 2 0 0 1 8.5 42 V41 A2.5 2.5 0 0 1 11 38.5 Z";
const P = (r, a) => `${(31.5 + r * Math.cos((a * Math.PI) / 180)).toFixed(2)} ${(15.5 + r * Math.sin((a * Math.PI) / 180)).toFixed(2)}`;
const arc = (kind, r, part) => {
  const tag = ` data-part="${part}" opacity="0"`;
  if (kind === "glyph") return `<path${tag} d="M${P(r + 1.3, -82)} A${r + 1.3} ${r + 1.3} 0 0 1 ${P(r + 1.3, -8)} L${P(r - 1.3, -8)} A${r - 1.3} ${r - 1.3} 0 0 0 ${P(r - 1.3, -82)} Z"/>`;
  const paint = kind === "svg" ? ` fill="none" stroke="${C.shade}" stroke-width="2.6" stroke-linecap="round"` : "";
  return `<path${tag} d="M${P(r, -82)} A${r} ${r} 0 0 1 ${P(r, -8)}"${paint}/>`;
};
const sig = (kind) => arc(kind, 7, "s1") + arc(kind, 11.3, "s2");
export default {
  name: "satellite-dish", label: "Satellite dish", group: "Communication", story: "Dish swings to aim, signal beams in", color: C.base, accent: C.accent,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${sig("svg")}
  <path d="${MAST}" fill="${C.accentShade}"/>
  ${solid(STAND, { base: C.accent, shade: C.accentShade }, 1)}
  <g data-part="dish">${solid(DISH, C, 1.6)}
    <ellipse ${FACE} fill="${C.light}"/>
    <path d="${ARM}" fill="${C.accentShade}"/>
    <circle ${KNOB} fill="${C.accent}"/></g>
</svg>`,
  glyph: `
  ${sig("glyph")}
  <path d="${MAST}"/><path d="${STAND}"/>
  <g data-part="dish"><path d="${DISH}"/><ellipse class="ko" ${FACE}/><path d="${ARM}"/>
    <circle class="gap" ${KNOB}/><circle ${KNOB}/></g>`,
  line: `
  ${sig("line")}
  <path class="s ac" d="${MAST}"/><path class="s ac" d="${STAND}"/>
  <g data-part="dish"><path class="s" d="${DISH}"/><ellipse class="s lt" ${FACE}/>
    <path d="M21 26 L29.3 17.7"/><circle class="s ac" ${KNOB}/></g>`,
  parts: { s1: null, s2: null, dish: null },
  motion: [
    { verb: "ring", sfx: "none", part: "dish", pivot: [17, 31], style: "swing", amp: 7, cycles: 2, tone: "none" },
    { verb: "light", sfx: "beep", sequence: ["s1", "s2"], fill: true, hold: 520, tone: "none", delay: 380 },
  ],
  pen: { 3: "M23.7 41.25 L9.8 41.25", 4: [8.6, 6.2], 5: "M37.1 25.96 L4.9 25.96" },
};
