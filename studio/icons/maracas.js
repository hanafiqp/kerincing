import { solid, gloss } from "./kit.js";
const C = { base: "#FF5A4E", shade: "#D13A30", light: "#FFE0DC", handle: "#FFC94D", handleShade: "#D99A1A" };
// A pair of maracas standing in a V, handles together at the bottom. Each is shaken
// from its grip in turn and the seeds rattle.
const HEAD = (x) => `M${x} 5.5 C${x + 4.6} 5.5 ${x + 7.5} 9.5 ${x + 7.5} 14.5 C${x + 7.5} 19.5 ${x + 4.6} 23 ${x} 23 C${x - 4.6} 23 ${x - 7.5} 19.5 ${x - 7.5} 14.5 C${x - 7.5} 9.5 ${x - 4.6} 5.5 ${x} 5.5 Z`;
const HANDLE = (x) => `x="${x - 1.9}" y="21.5" width="3.8" height="20" rx="1.9"`;
const BAND = (x) => `M${x - 7} 15.5 C${x - 3} 17.5 ${x + 3} 17.5 ${x + 7} 15.5`;
const one = (side, x, a, layer) => {
  const tilt = `transform="rotate(${a} ${x} 42)"`;
  const s = { base: C.base, shade: C.shade };
  if (layer === "svg") return `<g data-part="${side}"><g ${tilt}>
    <rect ${HANDLE(x)} fill="${C.handle}"/><rect class="dt" x="${x - 1.9}" y="36" width="3.8" height="1.6" fill="${C.handleShade}"/>
    ${solid(HEAD(x), s, 1.4)}
    <path d="${BAND(x)}" fill="none" stroke="${C.light}" stroke-width="2" stroke-linecap="round"/>
    <path class="dt" d="M${x - 5} 11 l2 -2 l2 2 l2 -2 l2 2 l2 -2" fill="none" stroke="${C.handle}" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>
    <path class="hl" d="M${x - 4.5} 12 A5 5 0 0 1 ${x - 2} 8.5" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="1.8" stroke-linecap="round"/></g></g>`;
  if (layer === "glyph") return `<g data-part="${side}"><g ${tilt}><rect ${HANDLE(x)}/><path class="gap" d="${HEAD(x)}"/><path d="${HEAD(x)}"/>
    <path class="ko" d="M${x - 7} 15 C${x - 3} 17 ${x + 3} 17 ${x + 7} 15 L${x + 6.6} 17.4 C${x + 3} 19.2 ${x - 3} 19.2 ${x - 6.6} 17.4 Z"/></g></g>`;
  return `<g data-part="${side}"><g ${tilt}><rect class="s ac" ${HANDLE(x)}/><path class="s" d="${HEAD(x)}"/><path d="${BAND(x)}"/></g></g>`;
};
const draw = (layer) => one("left", 19, -15, layer) + one("right", 29, 15, layer);
export default {
  name: "maracas", label: "Maracas", group: "Music", story: "Shake, shake: the seeds rattle", color: C.base, accent: C.handle,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">${draw("svg")}</svg>`,
  glyph: draw("glyph"),
  line: draw("line"),
  parts: { left: null, right: null },
  motion: [
    { verb: "ring", sfx: "shaker", part: "left", pivot: [19, 42], style: "rattle", amp: 9 },
    { verb: "ring", sfx: "none", part: "right", pivot: [29, 42], style: "rattle", amp: 9, delay: 90 },
  ],
  pen: { 0: "M19 22.8 L19 40.2", 1: [0.2, 6.2], 3: "M29 22.8 L29 40.2", 4: [0.2, 6.2] },
};
