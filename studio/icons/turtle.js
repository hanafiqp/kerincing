import { solid, gloss } from "./kit.js";
const C = { base: "#3DBE6A", shade: "#27964C", light: "#D4F5DD", skin: "#A8E063", skinShade: "#7DBA3A" };
// Turtle, side view facing right: a high domed shell on a rim, two stubby legs, a head on a neck that hides in the shell.
const SHELL = "M8 30 C8 19 15 12.5 23 12.5 C31 12.5 38 19 38 30 Z";
const RIM = "M6 28.5 H40 A2.25 2.25 0 0 1 40 33 H6 A2.25 2.25 0 0 1 6 28.5 Z";
const LEGS = "M10 31 H16 V38 A2.5 2.5 0 0 1 13.5 40.5 H12.5 A2.5 2.5 0 0 1 10 38 Z M28 31 H34 V38 A2.5 2.5 0 0 1 31.5 40.5 H30.5 A2.5 2.5 0 0 1 28 38 Z";
const HEAD = "M33.5 31 C34 27 35.5 23 37 21.5 C38.5 19.5 42 19 43.5 21 C45 23 44.3 26.5 41.5 27.5 C40 28 39 29.5 38.5 31 Z";
// Line layer: dome and rim as one outline, so the rim does not add a double line of ink.
const SHELL_L = "M8 28.5 C8 19 15 12.5 23 12.5 C31 12.5 38 19 38 28.5 H40 A2.25 2.25 0 0 1 40 33 H6 A2.25 2.25 0 0 1 6 28.5 Z";
const PLATE = "M19 19.5 L23 17 L27 19.5 V24 L23 26.5 L19 24 Z";
export default {
  name: "turtle", label: "Turtle", group: "Animals", story: "Head ducks into the shell, peeks out", color: C.base, accent: C.skin,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="head">${solid(HEAD, { base: C.skin, shade: C.skinShade }, 1)}
    <circle cx="41" cy="22.6" r="1.6" fill="#24342A"/></g>
  <path d="${LEGS}" fill="${C.skinShade}"/>
  <path class="dt" d="M8 29 L4.5 31 L8 32.5 Z" fill="${C.skinShade}"/>
  ${solid(SHELL, C, 1.2)}
  <path d="${PLATE}" fill="${C.light}"/>
  <path class="dt" d="M19 22 H12 M27 22 H34 M23 17 V13 M19 24 L14 28.5 M27 24 L32 28.5" stroke="${C.shade}" stroke-width="1.6" stroke-linecap="round"/>
  <path d="${RIM}" fill="${C.shade}"/>
  ${gloss(14, 18, 4)}
</svg>`,
  glyph: `
  <g data-part="head"><path d="${HEAD}"/><circle class="ko" cx="41" cy="22.6" r="1.6"/></g>
  <path d="${LEGS}"/>
  <path class="gap" d="${SHELL}"/><path d="${SHELL}"/><path class="ko" d="${PLATE}"/>
  <path class="gap" d="${RIM}"/><path d="${RIM}"/>`,
  line: `
  <g data-part="head"><path class="s ac" d="${HEAD}"/><circle class="dot" cx="41" cy="22.6" r="1.1"/></g>
  <path class="s ac" d="${LEGS}"/>
  <path class="s" d="${SHELL_L}"/><path class="s lt" d="${PLATE}"/>`,
  parts: { head: null },
  face: { part: "head", x: 40.5, y: 23, s: 0.6 },
  motion: [{ verb: "slide", sfx: "pop", part: "head", by: [-7, 2], hold: 380, material: "none" }],
  pen: { 3: [28.4, 7] },
};
