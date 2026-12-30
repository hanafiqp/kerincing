import { solid, gloss } from "./kit.js";
const C = { base: "#FFC21A", shade: "#D99A00", light: "#FFF1C2" };
// Hard hat seen from the front: a dome with a wide brim and a headlamp on the front.
// The lens is dark glass at rest, so the light coming on reads clearly.
const DOME = "M8 31 C8 19 14.5 11 24 11 C33.5 11 40 19 40 31 Z";
const BRIM = "M4 31 H44 V33 A3 3 0 0 1 41 36 H7 A3 3 0 0 1 4 33 Z";
const LAMP = "M21 18 H27 A2.5 2.5 0 0 1 29.5 20.5 V24.5 A2.5 2.5 0 0 1 27 27 H21 A2.5 2.5 0 0 1 18.5 24.5 V20.5 A2.5 2.5 0 0 1 21 18 Z";
export default {
  name: "hard-hat", label: "Hard hat", group: "Tools", story: "Knock knock, headlamp clicks on", color: C.base, accent: "#8FA6CC", glowColor: "#FFF08A",
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="hat">${solid(DOME, C, 0)}
    <path class="dt" d="M21.5 11.4 V31 H26.5 V11.4 Q24 11 21.5 11.4 Z" fill="${C.shade}" opacity=".5"/>
    <path class="hl" d="M12 25 C12.5 20 15 16.5 18 14.5" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="2" stroke-linecap="round"/>
    ${solid(BRIM, C, 1.4)}
    <path d="${LAMP}" fill="#3D4A66"/><circle cx="24" cy="22.5" r="3" fill="#8FA6CC"/>
    <circle data-part="lamp" cx="24" cy="22.5" r="3.6" fill="#FFF08A" opacity="0"/></g>
</svg>`,
  glyph: `
  <g data-part="hat"><path d="${DOME}"/><path class="gap" d="${BRIM}"/><path d="${BRIM}"/>
    <path class="ko" d="${LAMP}"/><circle cx="24" cy="22.5" r="2.4"/>
    <circle data-part="lamp" class="lit" cx="24" cy="22.5" r="3.6" opacity="0"/></g>`,
  line: `
  <g data-part="hat"><path class="s" d="${DOME}"/><path class="dt" d="M24 13 V18"/><path class="s" d="${BRIM}"/>
    <path class="s ac" d="${LAMP}"/>
    <rect data-part="lamp" class="lit" x="19.5" y="19" width="9" height="7" rx="1.6" opacity="0"/></g>`,
  parts: { hat: null, lamp: "hat" },
  motion: [
    // Two knocks: chop hits at 60 and 260 ms; the hat dips at 70 ms (first press) and 270 ms (second press).
    { verb: "press", part: "hat", depth: 2.5, sfx: "chop", sfxAt: 60 },
    { verb: "press", part: "hat", depth: 2.5, delay: 200, sfx: "none" },
    // Then the lamp switches on with a click.
    { verb: "light", glow: "lamp", delay: 460, hold: 500, sfx: "click" },
  ],
  pen: { 0: [38.6, 6.5], 2: "M42.7 33.49 L5.3 33.49" },
};
