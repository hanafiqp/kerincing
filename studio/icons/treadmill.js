import { solid } from "./kit.js";
const C = { base: "#22B8CF", shade: "#138A9C", light: "#DDF6FA", belt: "#8FA3D9", beltShade: "#6B7FB5" };
// Treadmill side view: a long running deck (the belt) at the bottom, an upright post at the front
// rising to a wide console with a screen. (A handrail line was dropped: it pushed navy ink over budget.)
const DECK = "M8.5 31 H39.5 A4.5 4.5 0 0 1 44 35.5 V39 A4.5 4.5 0 0 1 39.5 43.5 H8.5 A4.5 4.5 0 0 1 4 39 V35.5 A4.5 4.5 0 0 1 8.5 31 Z";
const POST = "M30.5 31.5 L27.5 15 H36.5 L39.5 31.5 Z";
const CONSOLE = "M24 4 H41 A3 3 0 0 1 44 7 V14 A3 3 0 0 1 41 17 H24 A3 3 0 0 1 21 14 V7 A3 3 0 0 1 24 4 Z";
const SCREEN = "M25 7.5 H40 V13.5 H25 Z";
export default {
  name: "treadmill", label: "Treadmill", group: "Sports", story: "Console beeps on, the belt starts rolling", color: C.base, accent: C.belt,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(POST, C, 1)}
  ${solid(DECK, { base: C.belt, shade: C.beltShade }, 1.4)}
  <g data-part="tread"><path d="M11 37.2 H16 M21 37.2 H26" stroke="${C.light}" stroke-width="1.8" stroke-linecap="round" opacity=".7"/></g>
  ${solid(CONSOLE, C, 1.2)}
  <path d="${SCREEN}" fill="${C.light}"/>
  <path data-part="glow" d="${SCREEN}" fill="#FFE27A" opacity="0"/>
</svg>`,
  glyph: `
  <path d="${POST}"/><path d="${DECK}"/>
  <g data-part="tread"><path class="ko" d="M11 36.3 H16 V38.1 H11 Z M21 36.3 H26 V38.1 H21 Z"/></g>
  <path class="gap" d="${CONSOLE}"/><path d="${CONSOLE}"/><path class="ko" d="${SCREEN}"/>
  <path data-part="glow" d="${SCREEN}" opacity="0"/>`,
  line: `
  <path class="s" d="${POST}"/><path class="s ac" d="${DECK}"/>
  <g data-part="tread"><path d="M11.5 37.2 H15.5 M21.5 37.2 H25.5"/></g>
  <path class="s" d="${CONSOLE}"/><path class="s lt" d="${SCREEN}"/>
  <path data-part="glow" class="lit" d="${SCREEN}" opacity="0"/>`,
  parts: { tread: null, glow: null },
  motion: [
    { verb: "light", sfx: "beep", glow: "glow", hold: 900 },
    { verb: "slide", part: "tread", by: [-6, 0], hold: 420, material: "none", delay: 200 },
  ],
  pen: { 1: [7.4, 6.9], 3: [9.8, 5.6], 4: "M26.3 10.5 L38.7 10.5" },
};
