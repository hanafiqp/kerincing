import { solid } from "./kit.js";
const C = { base: "#EC4899", shade: "#C42A7A", light: "#FCE0EF", face: "#FFC94D", faceShade: "#D99A1A" };
// Face unlock: four viewfinder corners around a smiling face.
// The corners snap in on the face with a beep, then the face pops: recognised.
const disc = (cx, cy, r) => `M${cx - r} ${cy} A${r} ${r} 0 1 0 ${cx + r} ${cy} A${r} ${r} 0 1 0 ${cx - r} ${cy} Z`;
// Top-left corner; the other three are mirrors of it.
const CORNER = "M4 16 V9.5 A5.5 5.5 0 0 1 9.5 4 H16 V8.5 H10.5 A2 2 0 0 0 8.5 10.5 V16 Z";
const MIRRORS = ["", "translate(48 0) scale(-1 1)", "translate(0 48) scale(1 -1)", "translate(48 48) scale(-1 -1)"];
const FACE = disc(24, 24, 10);
const SMILE = "M19.5 27 Q24 31.5 28.5 27";
export default {
  name: "face-scan", label: "Face scan", group: "Security", story: "Corners lock on, face smiles back", color: C.base, accent: C.face,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="frame">${MIRRORS.map((t) => `<g transform="${t}">${solid(CORNER, C, 1.2)}</g>`).join("")}</g>
  <g data-part="face">${solid(FACE, { base: C.face, shade: C.faceShade }, 1.4)}
    <circle cx="20.5" cy="22" r="1.7" fill="#7A4A00"/><circle cx="27.5" cy="22" r="1.7" fill="#7A4A00"/>
    <path d="${SMILE}" fill="none" stroke="#7A4A00" stroke-width="2" stroke-linecap="round"/></g>
</svg>`,
  glyph: `
  <g data-part="frame">${MIRRORS.map((t) => `<path transform="${t}" d="${CORNER}"/>`).join("")}</g>
  <g data-part="face"><path d="${FACE}"/>
    <circle class="ko" cx="20.5" cy="22" r="1.8"/><circle class="ko" cx="27.5" cy="22" r="1.8"/>
    <path class="ko" d="M18.7 26.4 A1 1 0 0 1 20.2 25.9 Q24 29.4 27.8 25.9 A1 1 0 0 1 29.3 26.4 Q24 33.2 18.7 26.4 Z"/></g>`,
  line: `
  <g data-part="frame">${MIRRORS.map((t) => `<path class="s" transform="${t}" d="${CORNER}"/>`).join("")}</g>
  <g data-part="face"><path class="s ac" d="${FACE}"/>
    <circle class="dot" cx="20.5" cy="22" r="1.6"/><circle class="dot" cx="27.5" cy="22" r="1.6"/><path d="${SMILE}"/></g>`,
  parts: { frame: null, face: null },
  motion: [
    { verb: "pop", sfx: "beep", part: "frame", scale: 0.86 },
    { verb: "pop", sfx: "success", part: "face", scale: 1.15, delay: 380 },
  ],
};
