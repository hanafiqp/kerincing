import { solid } from "./kit.js";
const C = { base: "#F5B83D", shade: "#C98E1A", light: "#FFEFC7" };
const STEEL = { base: "#A9BEDC", shade: "#7F95B5" };
// Hex bolt on the diagonal, head top left: a shank threaded all the way (ridges in its silhouette),
// and a nut part way along. The nut runs up the thread to the head and seats with a clink.
// Drawn upright in a local frame, then turned -45deg, so the nut's slide in that frame runs along the bolt.
const TILT = `transform="rotate(-45 24 24)"`;
const HEAD = "M16 3.5 H32 A2.5 2.5 0 0 1 34.5 6 V10.5 A2.5 2.5 0 0 1 32 13 H16 A2.5 2.5 0 0 1 13.5 10.5 V6 A2.5 2.5 0 0 1 16 3.5 Z";
const ridges = [16, 21, 26, 31, 36, 41, 46];
const SHANK = `M19 11 H29 V13.5${ridges.map((y) => ` L31 ${y} L29 ${y + 2.5}`).join("")} L27 50 H21 L19 48.5${[...ridges].reverse().map((y) => ` L17 ${y} L19 ${y - 2.5}`).join("")} Z`;
const NUT = "M17 21 H31 A2.5 2.5 0 0 1 33.5 23.5 V28 A2.5 2.5 0 0 1 31 30.5 H17 A2.5 2.5 0 0 1 14.5 28 V23.5 A2.5 2.5 0 0 1 17 21 Z";
export default {
  name: "nut-bolt", label: "Nut and bolt", group: "Tools", story: "Nut runs up the thread, seats tight", color: C.base, accent: STEEL.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g ${TILT}><path d="${SHANK}" fill="${C.base}"/>
  ${ridges.map((y) => `<path class="dt" d="M17.6 ${y + 0.6} L30.4 ${y - 1.4} V${y} L19 ${y + 2} Z" fill="${C.shade}"/>`).join("")}
  <g data-part="head">${solid(HEAD, C, 0)}<rect class="dt" x="19.4" y="3.5" width="1.4" height="9.5" fill="${C.shade}"/><rect class="dt" x="27.2" y="3.5" width="1.4" height="9.5" fill="${C.shade}"/></g>
  <g data-part="nut">${solid(NUT, STEEL, 0)}<rect class="dt" x="19.4" y="21" width="1.4" height="9.5" fill="${STEEL.shade}"/><rect class="dt" x="27.2" y="21" width="1.4" height="9.5" fill="${STEEL.shade}"/></g></g>
</svg>`,
  glyph: `
  <g ${TILT}><path d="${SHANK}"/>
  <g data-part="head"><path class="gap" d="${HEAD}"/><path d="${HEAD}"/></g>
  <g data-part="nut"><path class="gap" d="${NUT}"/><path d="${NUT}"/><rect class="ko dt" x="19.4" y="21" width="1.6" height="9.5"/><rect class="ko dt" x="27" y="21" width="1.6" height="9.5"/></g></g>`,
  line: `
  <g ${TILT}><path class="s" d="${SHANK}"/>
  <g data-part="head"><path class="s" d="${HEAD}"/></g>
  <g data-part="nut"><path class="s ac" d="${NUT}"/><path class="dt" d="M20.5 23.8 V27.7 M27.5 23.8 V27.7"/></g></g>`,
  parts: { head: null, nut: null },
  motion: [
    // The nut runs 7 units up the thread in 300 ms with a rasp (10 scrapes over ~0.55 s).
    { verb: "slide", part: "nut", by: [0, -7], material: "none", hold: 320, sfx: "rasp" },
    // It seats against the head at 300 ms: the head gives a small jolt (pop peaks at 290 + 110 = 400 ms) and clinks as it lands.
    { verb: "pop", part: "head", scale: 1.06, tone: "none", sfx: "clink", delay: 290 },
  ],
  pen: { 1: [8.6, 5.6] },
};
