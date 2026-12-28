import { solid } from "./kit.js";
const C = { base: "#8A5A3B", shade: "#633F28", light: "#E9D3BF", sand: "#F2BE5C", glass: "#EAF4F8" };
const cap = (y) => `M12 ${y} H36 A2.75 2.75 0 0 1 36 ${y + 5.5} H12 A2.75 2.75 0 0 1 12 ${y} Z`;
const GLASS = "M15 10.5 H33 C33 17.5 26.6 20.5 26 24 C26.6 27.5 33 30.5 33 37.5 H15 C15 30.5 21.4 27.5 22 24 C21.4 20.5 15 17.5 15 10.5 Z";
const SAND_TOP = "M17.8 14 H30.2 C29.7 18 26 20.5 24 22.3 C22 20.5 18.3 18 17.8 14 Z";
const SAND_LOW = "M18 36.5 C19 33 21.2 31.5 24 31.5 C26.8 31.5 29 33 30 36.5 Z";
export default {
  name: "hourglass", label: "Hourglass", group: "Front desk", story: "Turns over, sand trickles down", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="hourglass">
    <rect class="dt" x="11.5" y="9" width="2.5" height="30" rx="1.25" fill="${C.base}"/><rect class="dt" x="34" y="9" width="2.5" height="30" rx="1.25" fill="${C.base}"/>
    <path d="${GLASS}" fill="${C.glass}"/>
    <path d="${SAND_TOP}" fill="${C.sand}"/>
    <path d="${SAND_LOW}" fill="${C.sand}"/>
    <rect data-part="stream" x="23.2" y="22.5" width="1.6" height="9.5" rx=".8" fill="${C.sand}" opacity="0"/>
    <path class="hl" d="M17.5 13.5 C17.8 16 19 17.5 20.5 18.8" fill="none" stroke="#fff" stroke-opacity=".8" stroke-width="1.8" stroke-linecap="round"/>
    ${solid(cap(5), C, 1.5)}${solid(cap(37.5), C, 1.5)}</g>
</svg>`,
  glyph: `
  <g data-part="hourglass">
    <path d="${GLASS}"/><path class="ko" d="${SAND_TOP}"/><path class="ko" d="${SAND_LOW}"/>
    <rect data-part="stream" class="lit" x="23.2" y="22.5" width="1.6" height="9.5" rx=".8" opacity="0"/>
    <path class="gap" d="${cap(5)}"/><path d="${cap(5)}"/><path class="gap" d="${cap(37.5)}"/><path d="${cap(37.5)}"/></g>`,
  line: `
  <g data-part="hourglass">
    <path class="dt" d="M12.75 10 V38 M35.25 10 V38"/>
    <path class="s" d="${GLASS}"/><path class="dot" d="${SAND_TOP}"/><path class="dot" d="${SAND_LOW}"/>
    <rect data-part="stream" class="lit" x="23.2" y="22.5" width="1.6" height="9.5" rx=".8" opacity="0"/>
    <path class="s" d="${cap(5)}"/><path class="s" d="${cap(37.5)}"/></g>`,
  parts: { hourglass: null, stream: "hourglass" },
  motion: [
    { verb: "spin", part: "hourglass", pivot: [24, 24], turns: 1, duration: 1000, sound: "whoosh" },
    { verb: "light", glow: "stream", delay: 1150, hold: 700, tone: "none" },
  ],
};
