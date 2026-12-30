import { solid } from "./kit.js";
const C = { base: "#2BB3A3", shade: "#1E8578", light: "#BFEDE6", dome: "#E8FBF8" };
// Seen from below: four paddle blades round a hub. Each blade is drawn
// pointing up, then turned round the centre (24,24).
const at = (a) => {
  const r = (a * Math.PI) / 180, c = Math.cos(r), s = Math.sin(r);
  return (x, y) => `${(24 + (x - 24) * c - (y - 24) * s).toFixed(2)} ${(24 + (x - 24) * s + (y - 24) * c).toFixed(2)}`;
};
const blade = (a) => {
  const p = at(a);
  return `M${p(22, 18)} L${p(20, 8)} A4 4 0 0 1 ${p(28, 8)} L${p(26, 18)} Z`;
};
// Line layer: wider blades and one cream hub (no ring inside a ring), less navy in fun.
const bladeL = (a) => {
  const p = at(a);
  return `M${p(21.5, 18)} L${p(19, 8)} A5 5 0 0 1 ${p(29, 8)} L${p(26.5, 18)} Z`;
};
const rib = (a) => {
  const p = at(a);
  return `<path class="dt" d="M${p(24, 16)} L${p(24, 8)}" stroke="${C.light}" stroke-opacity=".6" stroke-width="1.6" stroke-linecap="round"/>`;
};
const ANGLES = [15, 105, 195, 285];
export default {
  name: "ceiling-fan", label: "Ceiling fan", group: "Room", story: "Blades spin up, then slow down", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="blades">${ANGLES.map((a) => solid(blade(a), C, 1.5) + rib(a)).join("")}</g>
  <circle class="sh" cx="24" cy="25.2" r="6.5" fill="${C.shade}"/>
  <circle cx="24" cy="24" r="6.5" fill="${C.shade}"/>
  <circle cx="24" cy="24" r="3.5" fill="${C.dome}"/>
</svg>`,
  glyph: `
  <g data-part="blades">${ANGLES.map((a) => `<path d="${blade(a)}"/>`).join("")}</g>
  <circle cx="24" cy="24" r="6.5"/><circle class="ko" cx="24" cy="24" r="3.5"/>`,
  line: `
  <g data-part="blades">${ANGLES.map((a) => `<path class="s" d="${bladeL(a)}"/>`).join("")}</g>
  <circle class="s lt" cx="24" cy="24" r="6.5"/>`,
  parts: { blades: null },
  motion: [{ verb: "spin", part: "blades", pivot: [24, 24], turns: 2, dir: 1, duration: 1500, sound: "whoosh" }],
  pen: { 1: [9.2, 5.6], 2: [5, 5.6] },
};
