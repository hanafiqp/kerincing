import { solid } from "./kit.js";
const C = { base: "#FF7A45", shade: "#c25d34" };
const P = { base: "#FFF6DF", shade: "#E3D3AA" };
const TRACK = "M10 16 H38 A6 6 0 0 1 44 22 V26 A6 6 0 0 1 38 32 H10 A6 6 0 0 1 4 26 V22 A6 6 0 0 1 10 16 Z";
const RING = "M10 16 H38 A6 6 0 0 1 44 22 V26 A6 6 0 0 1 38 32 H10 A6 6 0 0 1 4 26 V22 A6 6 0 0 1 10 16 Z M11 19 H37 A4 4 0 0 1 41 23 V25 A4 4 0 0 1 37 29 H11 A4 4 0 0 1 7 25 V23 A4 4 0 0 1 11 19 Z";
const FILL = "M10 16 H26 A5 5 0 0 1 31 21 V27 A5 5 0 0 1 26 32 H10 A6 6 0 0 1 4 26 V22 A6 6 0 0 1 10 16 Z";
const STRIPES = "M10 28 L15 20 M20 28 L25 20";
const STRIPES_F = "M8.64 27.15 L13.64 19.15 A1.6 1.6 0 0 1 16.36 20.85 L11.36 28.85 A1.6 1.6 0 0 1 8.64 27.15 Z M18.64 27.15 L23.64 19.15 A1.6 1.6 0 0 1 26.36 20.85 L21.36 28.85 A1.6 1.6 0 0 1 18.64 27.15 Z";
export default {
  name: "progress-bar", label: "Progress bar", group: "Form controls", story: "Bar runs to full, then settles back", color: C.base,
  body: "ui", size: 0.85, glass: { back: ["fill"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(TRACK, P, 1.4)}
  <g data-part="fill"><path d="${FILL}" fill="${C.base}"/>
    <g data-part="stripes"><path d="${STRIPES}" fill="none" stroke="${P.base}" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></g></g>
</svg>`,
  glyph: `
  <path fill-rule="evenodd" d="${RING}"/>
  <g data-part="fill"><path d="${FILL}"/>
    <g data-part="stripes"><path class="ko" d="${STRIPES_F}"/></g></g>`,
  line: `
  <path class="s lt" d="${TRACK}"/>
  <g data-part="fill"><path class="s" d="${FILL}"/>
    <g data-part="stripes"><path d="${STRIPES}"/></g></g>`,
  parts: { fill: null, stripes: "fill" },
  motion: [
    { verb: "open", part: "fill", hinge: [4, 24], mode: "fold", axis: "x", fold: 1.46, hold: 420, sfx: "grow" },
    { verb: "slide", part: "stripes", by: [2, 0], hold: 420, material: "none", sfx: "none" },
  ],
  pen: { 0: [30.2, 7.1] },
};
