import { solid } from "./kit.js";
const C = { base: "#FF5F57", shade: "#D13C35", light: "#FFF3E6", needle: "#3A4A7A", high: "#FFC83D" };
// A half dial on a flat foot, with a high zone on the right and a needle on a hub.
const BODY = "M4 30 A20 20 0 0 1 44 30 V34 A4 4 0 0 1 40 38 H8 A4 4 0 0 1 4 34 Z";
const FACE = "M9.5 30 A14.5 14.5 0 0 1 38.5 30 V30.5 A2 2 0 0 1 36.5 32.5 H11.5 A2 2 0 0 1 9.5 30.5 Z";
const HIGH = "M34.25 19.75 A14.5 14.5 0 0 1 38.5 30 V30.5 A2 2 0 0 1 36.5 32.5 H33 V30 A9 9 0 0 0 30.4 23.6 Z";
const NEEDLE = "M21.70 28.78 L28.59 18.39 A1.4 1.4 0 0 1 31.06 19.71 L26.30 31.22 Z";
// One-color styles: the dial is a cut-out arc, with a shorter needle inside it.
const ARC = "M7.2 30 A16.8 16.8 0 0 1 40.8 30 A1.35 1.35 0 0 1 38.1 30 A14.1 14.1 0 0 0 9.9 30 A1.35 1.35 0 0 1 7.2 30 Z";
const SHORT = "M21.88 28.87 L27.55 20.56 A1.3 1.3 0 0 1 29.84 21.78 L26.12 31.13 Z";
const HUB = `cx="24" cy="30" r="3.8"`;
export default {
  name: "gauge", label: "Gauge", group: "Charts", story: "Needle drops to zero, swings back up", color: C.base, accent: C.high,
  body: "metal", size: 0.6,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(BODY, C)}<path d="${FACE}" fill="${C.light}"/><path d="${HIGH}" fill="${C.high}"/>
  <path class="dt" d="M13 27.5 H15.5 M17 20.5 L18.6 22.3 M24 18.5 V20.8" fill="none" stroke="${C.shade}" stroke-width="1.6" stroke-linecap="round"/>
  <g data-part="needle"><path d="${NEEDLE}" fill="${C.needle}"/><circle ${HUB} fill="${C.needle}"/></g>
</svg>`,
  glyph: `
  <path d="${BODY}"/><path class="ko" d="${ARC}"/>
  <g data-part="needle"><path class="ko" d="${SHORT}"/><circle class="ko" ${HUB}/></g>`,
  line: `
  <path class="s" d="${BODY}"/><path class="s lt" d="${FACE}"/><path class="s ac" d="${HIGH}"/>
  <g data-part="needle"><path class="s" d="${NEEDLE}"/><circle class="s" ${HUB}/></g>`,
  parts: { needle: null },
  motion: [{ verb: "open", part: "needle", hinge: [24, 30], angle: -106, hold: 160, sfx: "level" }],
  pen: { 0: [44.6, 7.4], 1: [15.2, 6.2], 2: "M32.86 21.97 L33.99 24.08 Q35.12 26.18 35.51 28.54 L35.96 31.3" },
};
