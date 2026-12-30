import { solid } from "./kit.js";
const C = { base: "#8CC63F", shade: "#6A9E25", light: "#F0F8E0", rod: "#3F5E16" };
const W = { base: "#FFC531", shade: "#D99E0F" };
// Pyramid metronome: tall wooden case, cream scale panel, a rod with a sliding weight that swings from a pivot low down.
const BODY = "M19.5 7 H28.5 A2 2 0 0 1 30.4 8.5 L39.4 40 A2 2 0 0 1 37.5 42.5 H10.5 A2 2 0 0 1 8.6 40 L17.6 8.5 A2 2 0 0 1 19.5 7 Z";
const PANEL = "M21 12 H27 L32.4 34 H15.6 Z";
const WEIGHT = "M20.5 14 H27.5 A1.5 1.5 0 0 1 29 15.5 V19.5 A1.5 1.5 0 0 1 27.5 21 H20.5 A1.5 1.5 0 0 1 19 19.5 V15.5 A1.5 1.5 0 0 1 20.5 14 Z";
export default {
  name: "metronome", label: "Metronome", group: "Time", story: "Arm swings side to side: tick, tock", color: C.base, accent: W.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(BODY, C)}
  <path d="${PANEL}" fill="${C.light}"/>
  ${[17, 21, 25, 29].map((y) => `<rect class="dt" x="${22.6 - (y - 12) * 0.12}" y="${y}" width="2" height="1.4" rx=".7" fill="${C.shade}"/><rect class="dt" x="${23.4 + (y - 12) * 0.12}" y="${y}" width="2" height="1.4" rx=".7" fill="${C.shade}"/>`).join("")}
  <rect class="dt" x="8.8" y="37" width="30.4" height="1.6" fill="${C.shade}"/>
  <g data-part="arm">
    <rect x="22.8" y="3.5" width="2.4" height="32" rx="1.2" fill="${C.rod}"/>
    ${solid(WEIGHT, W, 1.2)}</g>
  <circle cx="24" cy="35" r="2.6" fill="${C.shade}"/>
</svg>`,
  glyph: `
  <path d="${BODY}"/><path class="ko" d="${PANEL}"/>
  <g data-part="arm"><rect class="gap" x="22.8" y="3.5" width="2.4" height="32" rx="1.2"/><rect x="22.8" y="3.5" width="2.4" height="32" rx="1.2"/>
    <path class="gap" d="${WEIGHT}"/><path d="${WEIGHT}"/></g>
  <circle cx="24" cy="35" r="2.6"/>`,
  line: `
  <path class="s" d="${BODY}"/><path class="s lt" d="${PANEL}"/>
  <g data-part="arm"><path d="M24 34 V4.5"/><path class="s ac" d="${WEIGHT}"/></g>
  <circle class="dot" cx="24" cy="35" r="2"/>`,
  parts: { arm: null },
  motion: [{ verb: "ring", part: "arm", pivot: [24, 35], style: "swing", amp: 24, cycles: 3, tone: "tick" }],
  pen: { 0: [20.6, 7.4] },
};
