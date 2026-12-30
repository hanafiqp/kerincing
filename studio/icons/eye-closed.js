import { solid } from "./kit.js";
const C = { base: "#0EA5E9", shade: "#0B7FB5", light: "#E0F4FF", pupil: "#0B3A5C" };
// The "hide password" eye: a closed lid curving down with three lashes.
// It peeks open for a moment (the lid flips to an open eye) and shuts again.
const disc = (cx, cy, r) => `M${cx - r} ${cy} A${r} ${r} 0 1 0 ${cx + r} ${cy} A${r} ${r} 0 1 0 ${cx - r} ${cy} Z`;
// A round-ended bar from (x1,y1) to (x2,y2): lashes as fills (svg, glyph).
const bar = (x1, y1, x2, y2, w = 2.6) => {
  const L = Math.hypot(x2 - x1, y2 - y1), h = w / 2, nx = (-(y2 - y1) / L) * h, ny = ((x2 - x1) / L) * h;
  const f = (v) => +v.toFixed(2);
  return `M${f(x1 + nx)} ${f(y1 + ny)} L${f(x2 + nx)} ${f(y2 + ny)} A${h} ${h} 0 0 0 ${f(x2 - nx)} ${f(y2 - ny)} L${f(x1 - nx)} ${f(y1 - ny)} A${h} ${h} 0 0 0 ${f(x1 + nx)} ${f(y1 + ny)} Z`;
};
const LID = "M4.6 18.2 A2.4 2.4 0 0 1 8 17.4 Q24 32 40 17.4 A2.4 2.4 0 0 1 43.4 18.2 Q24 49 4.6 18.2 Z";
const LASHES = [[13.4, 29.6, 11, 34.8], [24, 33.6, 24, 39.4], [34.6, 29.6, 37, 34.8]];
const EYE = "M5.2 22.4 C10.8 14.6 17 11 24 11 C31 11 37.2 14.6 42.8 22.4 A2.8 2.8 0 0 1 42.8 25.6 C37.2 33.4 31 37 24 37 C17 37 10.8 33.4 5.2 25.6 A2.8 2.8 0 0 1 5.2 22.4 Z";
const INNER = "M8.6 24 C13.4 17.2 18.4 14.2 24 14.2 C29.6 14.2 34.6 17.2 39.4 24 C34.6 30.8 29.6 33.8 24 33.8 C18.4 33.8 13.4 30.8 8.6 24 Z";
const IRIS = disc(24, 24, 6.5);
export default {
  name: "eye-closed", label: "Hide (eye closed)", group: "Security", story: "Closed eye peeks open, shuts again", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="lid">${LASHES.map((l) => `<path d="${bar(...l)}" fill="${C.shade}"/>`).join("")}${solid(LID, C, 1.4)}</g>
  <g data-part="open" opacity="0">${solid(EYE, C, 1.6)}<path d="${INNER}" fill="${C.light}"/>
    <path d="${IRIS}" fill="${C.base}"/><path d="${disc(24, 24, 3)}" fill="${C.pupil}"/></g>
</svg>`,
  glyph: `
  <g data-part="lid">${LASHES.map((l) => `<path d="${bar(...l)}"/>`).join("")}<path d="${LID}"/></g>
  <g data-part="open" opacity="0"><path d="${EYE}"/><path class="ko" d="${INNER}"/><path d="${IRIS}"/><circle class="ko" cx="24" cy="24" r="2.6"/></g>`,
  line: `
  <g data-part="lid"><path d="${LASHES.map(([a, b, c, d]) => `M${a} ${b} L${c} ${d}`).join(" ")}"/><path class="s" d="${LID}"/></g>
  <g data-part="open" opacity="0"><path class="s" d="${EYE}"/><path class="s lt" d="${INNER}"/><path class="s" d="${IRIS}"/><circle class="dot" cx="24" cy="24" r="2.4"/></g>`,
  parts: { lid: null, open: null },
  motion: [{ verb: "open", part: "lid", hinge: [24, 25], mode: "fold", fold: 1, back: "open", hold: 420, material: "leather" }],
  pen: { 1: [24.8, 6.8] },
};
