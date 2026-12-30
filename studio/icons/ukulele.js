import { solid, gloss } from "./kit.js";
const C = { base: "#FF6FB5", shade: "#D9468F", light: "#FFE3F1", neck: "#B97A45", hole: "#6B3A22", string: "#FFF4E2", note: "#3FB8C9" };
// Small four-string ukulele, drawn upright and tilted 30 degrees to the left (head up-left).
// Strummed, it sways and a note pops up beside it.
const TILT = `transform="rotate(-30 24 24)"`;
const BODY = "M24 17.5 C29.5 17.5 32.5 20.4 32.5 24.2 C32.5 27 30.6 28.2 30.6 29.6 C30.6 31.2 35 32.8 35 37.2 C35 42 30.4 44.8 24 44.8 C17.6 44.8 13 42 13 37.2 C13 32.8 17.4 31.2 17.4 29.6 C17.4 28.2 15.5 27 15.5 24.2 C15.5 20.4 18.5 17.5 24 17.5 Z";
const NECK = `x="21.5" y="8" width="5" height="12"`;
const HEAD = "M21.5 2.5 H26.5 A2 2 0 0 1 28.5 4.5 V8.5 A1.5 1.5 0 0 1 27 10 H21 A1.5 1.5 0 0 1 19.5 8.5 V4.5 A2 2 0 0 1 21.5 2.5 Z";
const HOLE = `cx="24" cy="26.6" r="3.4"`;
const BRIDGE = `x="19.5" y="36.6" width="9" height="3" rx="1.5"`;
const note = (x, y) => `M${x} ${y} H${x + 2.2} C${x + 5.4} ${y + 1} ${x + 7.2} ${y + 3} ${x + 6.2} ${y + 6} C${x + 5.4} ${y + 4.6} ${x + 4} ${y + 3.8} ${x + 2.2} ${y + 3.8} V${y + 11} A3.6 2.8 -20 1 1 ${x} ${y + 9.6} Z`;
const NOTE = note(34, 4);
export default {
  name: "ukulele", label: "Ukulele", group: "Music", story: "Strummed, the ukulele sways and sings", color: C.base, accent: C.neck,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <path data-part="note" d="${NOTE}" fill="${C.note}" opacity="0"/>
  <g data-part="ukulele"><g ${TILT}>
    <rect ${NECK} fill="${C.neck}"/><path d="${HEAD}" fill="${C.neck}"/>
    <circle class="dt" cx="21.8" cy="5" r=".9" fill="${C.light}"/><circle class="dt" cx="26.2" cy="5" r=".9" fill="${C.light}"/>
    <circle class="dt" cx="21.8" cy="7.8" r=".9" fill="${C.light}"/><circle class="dt" cx="26.2" cy="7.8" r=".9" fill="${C.light}"/>
    ${solid(BODY, C, 1.4)}
    <circle ${HOLE} fill="${C.hole}"/><rect ${BRIDGE} fill="${C.neck}"/>
    <path d="M24 9 V38" stroke="${C.string}" stroke-width="1.4" stroke-linecap="round"/>
    <path class="dt" d="M22.8 9 V38 M25.2 9 V38" stroke="${C.string}" stroke-width=".7" opacity=".8"/>
    <path class="hl" d="M16.2 38 A7 7 0 0 1 18 34" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="2" stroke-linecap="round"/></g></g>
</svg>`,
  glyph: `
  <path data-part="note" d="${NOTE}" opacity="0"/>
  <g data-part="ukulele"><g ${TILT}>
    <rect ${NECK}/><path d="${HEAD}"/><path class="gap" d="${BODY}"/><path d="${BODY}"/>
    <circle class="ko" ${HOLE}/><rect class="ko" ${BRIDGE}/></g></g>`,
  line: `
  <path data-part="note" class="s" d="${NOTE}" opacity="0"/>
  <g data-part="ukulele"><g ${TILT}>
    <rect class="s ac" ${NECK}/><path class="s ac" d="${HEAD}"/><path class="s" d="${BODY}"/>
    <circle ${HOLE}/><path d="M20.8 38 H27.2"/></g></g>`,
  parts: { note: null, ukulele: null },
  motion: [
    { verb: "ring", sfx: "strum", part: "ukulele", pivot: [28, 31], style: "swing", amp: 5, cycles: 2 },
    { verb: "light", glow: "note", tone: "none", delay: 100 },
  ],
  pen: { 1: "M24 9.3 L24 18.7", 3: [21.8, 6.2] },
};
