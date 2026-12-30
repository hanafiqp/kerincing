import { solid, gloss } from "./kit.js";
const C = { base: "#FF5A5F", shade: "#D63E45", light: "#FFD9DA", kibble: "#C27A3A", kibbleShade: "#9A5A24", bone: "#FFF1E0" };
// Pet food bowl, side view: a heavy non-tip bowl that flares out at the bottom, a rounded rim,
// a heap of kibble above the rim, a bone printed on the front. The bowl clatters, the heap puffs up.
const KIBBLE = "M11 23 C10.5 18.5 13.5 16 17 17 C18 13.5 22 12.5 24.5 14.5 C27 12 31 13 32 16.5 C35 16 37.8 18.5 37 23 Z";
const BOWL = "M10.5 25 H37.5 L43.4 37.8 A2.6 2.6 0 0 1 41 41.5 H7 A2.6 2.6 0 0 1 4.6 37.8 Z";
const RIM = "M8 23.5 A2 2 0 0 1 10 21.5 H38 A2 2 0 0 1 40 23.5 V25.5 A2 2 0 0 1 38 27.5 H10 A2 2 0 0 1 8 25.5 Z";
const BONE = "M19.6 32.2 H28.4 A1.8 1.8 0 1 1 30.6 34 A1.8 1.8 0 1 1 28.4 35.8 H19.6 A1.8 1.8 0 1 1 17.4 34 A1.8 1.8 0 1 1 19.6 32.2 Z";
export default {
  name: "dog-bowl", label: "Dog bowl", group: "Pets & farm", story: "Bowl clatters, kibble heap puffs: crunch", color: C.base, accent: C.kibble,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="bowl">
    <g data-part="kibble">${solid(KIBBLE, { base: C.kibble, shade: C.kibbleShade }, 1)}
      <circle class="dt" cx="17" cy="20" r="1.2" fill="${C.kibbleShade}"/><circle class="dt" cx="24.5" cy="17.5" r="1.2" fill="${C.kibbleShade}"/>
      <circle class="dt" cx="31" cy="20" r="1.2" fill="${C.kibbleShade}"/></g>
    ${solid(BOWL, C, 1.4)}
    ${solid(RIM, C, 1)}
    <path d="${BONE}" fill="${C.bone}"/>
    ${gloss(11, 23, 9)}</g>
</svg>`,
  glyph: `
  <g data-part="bowl">
    <g data-part="kibble"><path d="${KIBBLE}"/></g>
    <path d="${BOWL}"/><path class="gap" d="${RIM}"/><path d="${RIM}"/>
    <path class="ko" d="${BONE}"/></g>`,
  line: `
  <g data-part="bowl">
    <g data-part="kibble"><path class="s ac" d="${KIBBLE}"/></g>
    <path class="s" d="${BOWL}"/><path class="s" d="${RIM}"/>
    <path class="s lt" d="${BONE}"/></g>`,
  parts: { bowl: null, kibble: "bowl" },
  face: { part: "bowl", x: 24, y: 24, s: 0.8 },
  motion: [
    { verb: "ring", sfx: "clink", part: "bowl", pivot: [24, 41.5], style: "swing", amp: 5, cycles: 2, tone: "none" },
    { verb: "pop", sfx: "crunch", part: "kibble", scale: 1.14, beats: 2, gap: 90, origin: "50% 100%", delay: 260 },
  ],
  pen: { 1: [32, 7], 2: "M9.3 24.5 L38.7 24.5" },
};
