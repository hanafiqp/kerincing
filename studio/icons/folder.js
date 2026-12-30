import { solid, gloss } from "./kit.js";
const C = { base: "#F0A830", shade: "#B97A17", light: "#FFE3A8", back: "#D98F22", ink: "#C9CED8" };
const BACK = "M9 8 H17.2 A2.5 2.5 0 0 1 19.4 9.3 L20.4 11 H39 A3 3 0 0 1 42 14 V35 A3 3 0 0 1 39 38 H9 A3 3 0 0 1 6 35 V11 A3 3 0 0 1 9 8 Z";
// Front cover: hinged on its bottom edge, tips forward toward you.
const FRONT = "M7 17 H41 A3 3 0 0 1 44 20.2 L42.6 39 A3 3 0 0 1 39.6 42 H8.4 A3 3 0 0 1 5.4 39 L4 20.2 A3 3 0 0 1 7 17 Z";
const PAPER = `x="10" y="14" width="28" height="22" rx="2.5"`;
export default {
  name: "folder", label: "Folder", group: "Office & tech", story: "Front tips open, paper peeks out", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <path d="${BACK}" fill="${C.back}"/>
  <g data-part="paper"><rect ${PAPER} fill="#fff"/>
    <rect class="dt" x="13" y="17.5" width="14" height="1.8" rx=".9" fill="${C.ink}"/>
    <rect class="dt" x="13" y="21.5" width="20" height="1.8" rx=".9" fill="${C.ink}"/></g>
  <g data-part="front">${solid(FRONT, C)}
    <rect class="dt" x="9" y="35" width="10" height="3" rx="1.5" fill="${C.light}"/>${gloss(8, 19.5, 12)}</g>
</svg>`,
  glyph: `
  <path d="${BACK}"/>
  <g data-part="paper"><rect class="gap" ${PAPER}/><rect ${PAPER}/><rect class="ko dt" x="13" y="17.5" width="14" height="2" rx="1"/></g>
  <g data-part="front"><path class="gap" d="${FRONT}"/><path d="${FRONT}"/><rect class="ko dt" x="9" y="35" width="10" height="3" rx="1.5"/></g>`,
  line: `
  <path class="s" d="${BACK}"/>
  <g data-part="paper"><rect class="s lt" ${PAPER}/><path class="dt" d="M13.5 18.5 H26"/></g>
  <g data-part="front"><path class="s" d="${FRONT}"/><path class="dt" d="M10 36.5 H18"/></g>`,
  parts: { paper: null, front: null },
  motion: [{ verb: "open", part: "front", hinge: [24, 42], mode: "fold", fold: 0.55, hold: 300, reveal: "paper", revealBy: -5, material: "paper" }],
  pen: { 0: [0.2, 7.4], 3: [65, 7.4] },
};
