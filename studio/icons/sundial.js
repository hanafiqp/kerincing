import { solid } from "./kit.js";
const C = { base: "#2CB9A6", shade: "#1C8C7D", light: "#DDF5F0", ink: "#15584F" };
const SUN = { base: "#FFC93C", shade: "#E0A514" };
// Garden sundial seen from the front and above: a round dial plate on a short column,
// the triangular gnomon standing on it, its shadow on the plate. The sun sits up left.
const PLATE = "M7 22 A18 10 0 1 0 43 22 A18 10 0 1 0 7 22 Z";
const FACE = "M11 22 A14 7 0 1 0 39 22 A14 7 0 1 0 11 22 Z";
const GNOMON = "M18 20.5 L28.4 8 A1 1 0 0 1 30 8.6 V20.5 Z";
const COLUMN = "M19 30 H31 V39 H19 Z";
const FOOT = "M14 38 H36 A2.75 2.75 0 0 1 36 43.5 H14 A2.75 2.75 0 0 1 14 38 Z";
export default {
  name: "sundial", label: "Sundial", group: "Time", story: "Sun climbs, the shadow swings round", color: C.base, accent: SUN.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <circle data-part="sun" cx="9.5" cy="8.5" r="5.5" fill="${SUN.base}"/>
  <path d="${COLUMN}" fill="${C.shade}"/>
  ${solid(FOOT, C, 1.4)}
  ${solid(PLATE, C, 2.2)}
  <path d="${FACE}" fill="${C.light}"/>
  ${[200, 230, 270, 310, 340].map((a) => { const r = (a * Math.PI) / 180; return `<circle class="dt" cx="${(25 + 11.5 * Math.cos(r)).toFixed(2)}" cy="${(22 + 5.6 * Math.sin(r)).toFixed(2)}" r=".9" fill="${C.shade}"/>`; }).join("")}
  <path data-part="shadow" d="M30 20.5 L37 22.5" stroke="${C.ink}" stroke-opacity=".55" stroke-width="2.6" stroke-linecap="round"/>
  ${solid(GNOMON, C, 0.8)}
</svg>`,
  glyph: `
  <circle data-part="sun" cx="9.5" cy="8.5" r="5.5"/>
  <path d="${COLUMN}"/><path d="${FOOT}"/>
  <path class="gap" d="${PLATE}"/><path d="${PLATE}"/><path class="ko" d="${FACE}"/>
  <path data-part="shadow" d="M30.3 19.3 L37.3 21.3 A1.3 1.3 0 0 1 36.7 23.7 L29.7 21.7 Z"/>
  <path class="gap" d="${GNOMON}"/><path d="${GNOMON}"/>`,
  line: `
  <circle data-part="sun" class="s ac" cx="9.5" cy="8.5" r="5.5"/>
  <path class="s" d="${COLUMN}"/><path class="s" d="${FOOT}"/>
  <path class="s" d="${PLATE}"/><path class="s lt" d="${FACE}"/>
  <path data-part="shadow" d="M30.5 20.7 L36.5 22.4"/>
  <path class="s" d="${GNOMON}"/>`,
  parts: { sun: null, shadow: null },
  motion: [
    { verb: "slide", part: "sun", by: [12, -2], hold: 520, material: "whoosh" },
    { verb: "open", part: "shadow", hinge: [30, 20.5], mode: "rotate", angle: 50, hold: 520, sfx: "none" },
  ],
};
