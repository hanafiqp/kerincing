import { solid, gloss } from "./kit.js";
const C = { base: "#1FA9E8", shade: "#127BAE", light: "#DDF3FF", gold: "#FFC23D", goldShade: "#D99A1A" };
// A memory module: a long board with three chips and gold contacts, split by the key notch.
const BOARD = "M7 12 H41 A3 3 0 0 1 44 15 V32 H4 V15 A3 3 0 0 1 7 12 Z";
const PADS = "M6 30 H25 V38 H7.5 A1.5 1.5 0 0 1 6 36.5 Z M30 30 H42 V36.5 A1.5 1.5 0 0 1 40.5 38 H30 Z";
const CHIPS = [9, 20, 31];
const chip = (x) => `x="${x}" y="16.5" width="8" height="10" rx="1.6"`;
export default {
  name: "ram-stick", label: "RAM", group: "AI & hardware", story: "Module clicks down, chips light in turn", color: C.base, accent: C.gold,
  body: "plastic", size: 0.5,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="stick"><path d="${PADS}" fill="${C.gold}"/>
    <path class="dt" d="M11 34 V38 M15.5 34 V38 M20 34 V38 M34.5 34 V38 M38.5 34 V38" stroke="${C.goldShade}" stroke-width="1.6"/>
    ${solid(BOARD, C, 1.4)}${gloss(8, 13.4, 12)}
    ${CHIPS.map((x, i) => `<rect ${chip(x)} fill="${C.light}"/><rect data-part="m${i + 1}" ${chip(x)} fill="${C.gold}" opacity="0"/>`).join("")}</g>
</svg>`,
  glyph: `
  <g data-part="stick"><path d="${PADS}"/><path class="gap" d="${BOARD}"/><path d="${BOARD}"/>
    ${CHIPS.map((x, i) => `<rect class="ko" ${chip(x)}/><rect data-part="m${i + 1}" x="${x + 2}" y="18.5" width="4" height="6" rx="1" opacity="0"/>`).join("")}</g>`,
  line: `
  <g data-part="stick"><path class="s ac" d="${PADS}"/><path class="s" d="${BOARD}"/>
    ${CHIPS.map((x, i) => `<rect class="s lt" ${chip(x)}/><rect data-part="m${i + 1}" class="lit" x="${x + 1}" y="17.5" width="6" height="8" rx="1" opacity="0"/>`).join("")}</g>`,
  parts: { stick: null, m1: "stick", m2: "stick", m3: "stick" },
  motion: [
    { verb: "press", sfx: "click", part: "stick", depth: 4, hold: 1500 },
    { verb: "light", sequence: ["m1", "m2", "m3"], fill: true, hold: 200, tone: "beep", delay: 200 },
  ],
  pen: { 1: [40.4, 7.4] },
};
