import { solid } from "./kit.js";
const C = { base: "#EF4F4F", shade: "#C23434" };
const A = { base: "#F2C27A", shade: "#C9944A" };
// A builder's hammer, drawn upright with its striking face on the left, then tilted 45 degrees.
const TILT = "translate(3 1.5) rotate(-45 24 24)";
const HEAD = "M12 3 H30 C34 3 37.5 5.6 39 9.8 A2.4 2.4 0 0 1 36.7 13 H34.4 C33 16.4 30.6 18 27.4 18 H12 A3 3 0 0 1 9 15 V6 A3 3 0 0 1 12 3 Z";
const HANDLE = "M21 11 H22.5 A4 4 0 0 1 26.5 15 V43 A4 4 0 0 1 22.5 47 H21 A4 4 0 0 1 17 43 V15 A4 4 0 0 1 21 11 Z";
const SPARKS = "M4.11 12.55 L0.11 11.55 A1.6 1.6 0 0 1 0.89 8.45 L4.89 9.45 A1.6 1.6 0 0 1 4.11 12.55 Z M5.15 19.96 L0.65 21.96 A1.6 1.6 0 0 1 -0.65 19.04 L3.85 17.04 A1.6 1.6 0 0 1 5.15 19.96 Z M10.28 24.96 L7.28 28.96 A1.6 1.6 0 0 1 4.72 27.04 L7.72 23.04 A1.6 1.6 0 0 1 10.28 24.96 Z";
export default {
  name: "build-hammer", label: "Build hammer", group: "Build & deploy", story: "Hammer swings back, strikes sparks", color: C.base, accent: A.base,
  body: "metal", size: 1.4,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g transform="${TILT}"><path data-part="sparks" d="${SPARKS}" fill="#FFC93C" opacity="0"/>
    <g data-part="hammer">${solid(HANDLE, A, 1)}<rect class="dt" x="17" y="37" width="9.5" height="2.4" fill="${A.shade}"/>${solid(HEAD, C, 1.4)}</g></g>
</svg>`,
  glyph: `
  <g transform="${TILT}"><path data-part="sparks" d="${SPARKS}" opacity="0"/>
    <g data-part="hammer"><path d="${HANDLE}"/><path class="gap" d="${HEAD}"/><path d="${HEAD}"/></g></g>`,
  line: `
  <g transform="${TILT}"><path data-part="sparks" class="lit" d="${SPARKS}" opacity="0"/>
    <g data-part="hammer"><path class="s ac" d="${HANDLE}"/><path class="s" d="${HEAD}"/></g></g>`,
  parts: { sparks: null, hammer: null },
  motion: [
    { verb: "open", part: "hammer", hinge: [22, 46], angle: 28, hold: 60 },
    { verb: "light", glow: "sparks", hold: 120, tone: "none", delay: 400 },
  ],
  pen: { 1: [19.4, 6.2], 2: [21.8, 6.2] },
};
