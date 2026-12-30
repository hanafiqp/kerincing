import { solid } from "./kit.js";
const C = { base: "#3B82F6", shade: "#2563D9", light: "#DCEAFF" };
// A verified seal: a scalloped rosette with a check mark.
// The rosette turns once, then the check pops with a success chime.
const N = 12, RV = 16.5, RB = 4.6; // bumps, valley radius, bump radius
const f = (v) => +v.toFixed(2);
const valley = (i) => { const a = ((i + 0.5) * 2 * Math.PI) / N - Math.PI / 2; return [f(24 + RV * Math.cos(a)), f(24 + RV * Math.sin(a))]; };
const ROSETTE = `M${valley(0).join(" ")} ` + Array.from({ length: N }, (_, i) => `A${RB} ${RB} 0 0 1 ${valley((i + 1) % N).join(" ")}`).join(" ") + " Z";
const CHECK = "M14.6 23.8 L17.6 20.8 L21.6 24.8 L30.4 16 L33.4 19 L21.6 30.8 Z";
export default {
  name: "verified-badge", label: "Verified", group: "Security", story: "Seal turns, check pops, chime", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="rosette">${solid(ROSETTE, C, 1.6)}</g>
  <g data-part="check"><path d="${CHECK}" fill="${C.light}"/></g>
</svg>`,
  glyph: `
  <g data-part="rosette"><path d="${ROSETTE}"/></g>
  <g data-part="check"><path class="ko" d="${CHECK}"/></g>`,
  line: `
  <g data-part="rosette"><path class="s" d="${ROSETTE}"/></g>
  <g data-part="check"><path class="s lt" d="${CHECK}"/></g>`,
  parts: { rosette: null, check: null },
  motion: [
    { verb: "spin", part: "rosette", pivot: [24, 24], turns: 1, duration: 650, sound: "whoosh" },
    { verb: "pop", sfx: "success", part: "check", scale: 1.35, delay: 520 },
  ],
  pen: { 0: [12.8, 7.4], 1: "M17.02 23.22 L21.6 27.8 L30.98 18.42" },
};
