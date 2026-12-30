import { solid, gloss } from "./kit.js";
const C = { base: "#F2503B", shade: "#C2321F", light: "#FFD6CC", leg: "#5A6475", smoke: "#C9CFD8" };
// Kettle grill: round bowl on splayed legs, a domed lid hinged at the right rim, smoke hidden under the lid.
const BOWL = "M7 23 H41 C41 32.5 33.5 38 24 38 C14.5 38 7 32.5 7 23 Z";
const LID = "M7 23 C7 13.5 14.5 8 24 8 C33.5 8 41 13.5 41 23 Z";
const KNOB = "M20.5 8.5 V6.5 A2 2 0 0 1 22.5 4.5 H25.5 A2 2 0 0 1 27.5 6.5 V8.5 Z";
const wispL = (x, y, h = 7.5, a = 2) => `M${x} ${y} C${x - a} ${y - h / 3} ${x + a} ${y - h * 0.53} ${x} ${y - h}`;
const wispG = (x, y, h = 7.5, a = 2, w = 1.2) =>
  `M${x - w} ${y} C${x - a - w} ${y - h / 3} ${x + a - w} ${y - h * 0.53} ${x - w} ${y - h} A${w} ${w} 0 0 1 ${x + w} ${y - h} ` +
  `C${x + a + w} ${y - h * 0.53} ${x - a + w} ${y - h / 3} ${x + w} ${y} A${w} ${w} 0 0 1 ${x - w} ${y} Z`;
// A filled bar with round ends (the glyph layer has no strokes).
const bar = (x1, y1, x2, y2, w = 3) => { const L = Math.hypot(x2 - x1, y2 - y1), r = w / 2, nx = (-(y2 - y1) / L) * r, ny = ((x2 - x1) / L) * r, f = (v) => +v.toFixed(2);
  return `M${f(x1 + nx)} ${f(y1 + ny)} L${f(x2 + nx)} ${f(y2 + ny)} A${r} ${r} 0 0 0 ${f(x2 - nx)} ${f(y2 - ny)} L${f(x1 - nx)} ${f(y1 - ny)} A${r} ${r} 0 0 0 ${f(x1 + nx)} ${f(y1 + ny)} Z`; };
const LEGS = [[15, 35, 11, 43.5], [33, 35, 37, 43.5]];
export default {
  name: "grill", label: "Grill", group: "Restaurant & bar", story: "Lid lifts, smoke rises, meat sizzles", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${LEGS.map(([a, b, c, d]) => `<path d="M${a} ${b} L${c} ${d}" stroke="${C.leg}" stroke-width="3" stroke-linecap="round"/>`).join("")}
  <g data-part="smoke" fill="none" stroke="${C.smoke}" stroke-width="2.4" stroke-linecap="round">
    <path d="M17 21 C15 18.5 19 16.5 17 13"/><path d="M24 21 C22 18.5 26 16.5 24 13"/></g>
  ${solid(BOWL, C, 1.6)}
  <rect class="dt" x="11" y="27" width="26" height="1.8" rx=".9" fill="${C.light}" opacity=".5"/>
  <g data-part="lid">${solid(LID, C, 1.2)}
    <path d="${KNOB}" fill="${C.leg}"/>
    <rect class="dt" x="20" y="13" width="8" height="1.8" rx=".9" fill="${C.shade}"/>
    <path class="hl" d="M12 19 A12 10 0 0 1 17 12.5" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width="2" stroke-linecap="round"/></g>
</svg>`,
  glyph: `
  ${LEGS.map(([a, b, c, d]) => `<path d="${bar(a, b, c, d)}"/>`).join("")}
  <g data-part="smoke"><path d="${wispG(17, 21, 8)}"/><path d="${wispG(24, 21, 8)}"/></g>
  <path d="${BOWL}"/>
  <rect class="ko dt" x="11" y="27" width="26" height="1.8" rx=".9"/>
  <g data-part="lid"><path d="${KNOB}"/><path class="gap" d="${LID}"/><path d="${LID}"/>
    <rect class="ko dt" x="20" y="13.5" width="8" height="1.8" rx=".9"/></g>`,
  line: `
  <path d="${LEGS.map(([a, b, c, d]) => `M${a} ${b} L${c} ${d}`).join(" ")}"/>
  <g data-part="smoke"><path d="${wispL(17, 21, 8)}"/><path d="${wispL(24, 21, 8)}"/></g>
  <path class="s" d="${BOWL}"/>
  <g data-part="lid"><path class="s" d="${KNOB}"/><path class="s" d="${LID}"/></g>`,
  parts: { smoke: null, lid: null },
  motion: [{ verb: "open", sfx: "sizzle", part: "lid", hinge: [41, 23], angle: 28, lift: [2, -2], hold: 650, reveal: "smoke", revealBy: -4, material: "hard" }],
  pen: { 3: [56.6, 6.2], 4: "M21.8 6.5 L26.2 6.5", 5: [35, 6.2] },
};
