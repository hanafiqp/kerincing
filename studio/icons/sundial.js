import { solid } from "./kit.js";
const C = { base: "#2CB9A6", shade: "#1C8C7D", light: "#DDF5F0", ink: "#15584F" };
const SUN = { base: "#FFC93C", shade: "#E0A514" };
// Garden sundial seen from the front and above: a round dial plate on a short column,
// the triangular gnomon standing on it, its shadow on the plate. The sun sits up left.
const PLATE = "M6 25 A18 11.5 0 1 0 42 25 A18 11.5 0 1 0 6 25 Z";
const FACE = "M9.5 25 A14.5 8.5 0 1 0 38.5 25 A14.5 8.5 0 1 0 9.5 25 Z";
const GNOMON = "M16 21.5 L27.5 9.5 A1 1 0 0 1 29 10.2 V21.5 Z";
const COLUMN = "M18.5 34 H29.5 V39 H18.5 Z";
const FOOT = "M13 38.5 H35 A2.5 2.5 0 0 1 37.5 41 A2.5 2.5 0 0 1 35 43.5 H13 A2.5 2.5 0 0 1 10.5 41 A2.5 2.5 0 0 1 13 38.5 Z";
export default {
  name: "sundial", label: "Sundial", group: "Time", story: "Sun climbs, the shadow swings round", color: C.base, accent: SUN.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <circle data-part="sun" cx="9.5" cy="8.5" r="4.5" fill="${SUN.base}"/>
  <path d="${COLUMN}" fill="${C.shade}"/>
  ${solid(FOOT, C, 1.4)}
  ${solid(PLATE, C, 2.2)}
  <path d="${FACE}" fill="${C.light}"/>
  ${[200, 230, 270, 310, 340].map((a) => { const r = (a * Math.PI) / 180; return `<circle class="dt" cx="${(24 + 12.2 * Math.cos(r)).toFixed(2)}" cy="${(25 - 7.1 * Math.sin(r) * -1).toFixed(2)}" r=".9" fill="${C.shade}"/>`; }).join("")}
  <path data-part="shadow" d="M28.5 21.5 L36.5 24.5" stroke="${C.ink}" stroke-opacity=".55" stroke-width="2.6" stroke-linecap="round"/>
  ${solid(GNOMON, C, 0.8)}
</svg>`,
  glyph: `
  <circle data-part="sun" cx="9.5" cy="8.5" r="4.5"/>
  <path d="${COLUMN}"/><path d="${FOOT}"/>
  <path class="gap" d="${PLATE}"/><path d="${PLATE}"/><path class="ko" d="${FACE}"/>
  <path data-part="shadow" d="M28.3 20.4 L36.9 23.6 A1.3 1.3 0 0 1 36.1 25.4 L27.5 22.2 Z"/>
  <path class="gap" d="${GNOMON}"/><path d="${GNOMON}"/>`,
  line: `
  <circle data-part="sun" class="s ac" cx="9.5" cy="8.5" r="4.5"/>
  <path class="s" d="${COLUMN}"/><path class="s" d="${FOOT}"/>
  <path class="s" d="${PLATE}"/><path class="s lt" d="${FACE}"/>
  <path data-part="shadow" d="M29 21.5 L36 24.2"/>
  <path class="s" d="${GNOMON}"/>`,
  parts: { sun: null, shadow: null },
  motion: [
    { verb: "slide", part: "sun", by: [11, -2.5], hold: 520, material: "whoosh" },
    { verb: "open", part: "shadow", hinge: [28.5, 21.5], mode: "rotate", angle: 55, hold: 520, sfx: "none" },
  ],
};
