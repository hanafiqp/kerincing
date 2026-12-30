import { solid } from "./kit.js";
const C = { base: "#FFC21F", shade: "#DB9A00", light: "#FFF1C4" };
const A = { base: "#2F9BFF", shade: "#1A74D1", light: "#DDF0FF" };

// Pointing hand: first finger up, the others folded, thumb out, blue cuff.
const HAND = "M16 25.4 V8 A4.2 4.2 0 0 1 24.4 8 V18.6 A3.3 3.3 0 0 1 31 18.6 V20 A3.1 3.1 0 0 1 37.2 20 V22 A2.9 2.9 0 0 1 43 22 V29.5 C43 34 41 36.5 40.4 40 H20 C17.6 35.5 11.4 31.4 7 27 A3.7 3.7 0 0 1 12.1 21.6 Z";
const CUFF = "M20 36.5 H40.5 A2.6 2.6 0 0 1 43.1 39.1 V41.4 A2.6 2.6 0 0 1 40.5 44 H20 A2.6 2.6 0 0 1 17.4 41.4 V39.1 A2.6 2.6 0 0 1 20 36.5 Z";
export default {
  name: "cursor-hand", label: "Hand cursor", group: "Cursors & actions", story: "Finger taps the link", color: C.base, accent: A.base, body: "ui", size: 0.4,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="hand">${solid(HAND, C, 1.4)}
    <path class="dt" d="M31 21 V26 M37.2 22.5 V26.5" fill="none" stroke="${C.shade}" stroke-width="1.8" stroke-linecap="round"/>${solid(CUFF, A, 1.4)}</g>
</svg>`,
  glyph: `
  <g data-part="hand"><path d="${HAND}"/><path class="gap" d="${CUFF}"/><path d="${CUFF}"/></g>`,
  line: `
  <g data-part="hand"><path class="s" d="${HAND}"/><path class="dt" d="M31 21 V25.5"/><path class="dt" d="M37.2 22.5 V26"/><path class="s ac" d="${CUFF}"/></g>`,
  parts: { hand: null },
  motion: [
    { verb: "press", part: "hand", hinge: [30, 44], angle: -9, hold: 90, sfx: "key" },
    { verb: "press", part: "hand", hinge: [30, 44], angle: -9, hold: 90, sfx: "none", delay: 480 },
  ],
  pen: { 0: [75.2, 7.4], 3: "M18.7 40.25 L41.8 40.25" },
};
