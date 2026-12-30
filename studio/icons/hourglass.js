import { solid } from "./kit.js";
const C = { base: "#C77D3A", shade: "#96592A", light: "#F1D9C0", sand: "#F2BE5C", glass: "#EAF4F8" };
const cap = (y) => `M12 ${y} H36 A2.75 2.75 0 0 1 36 ${y + 5.5} H12 A2.75 2.75 0 0 1 12 ${y} Z`;
const GLASS = "M15 10.5 H33 C33 17.5 26.6 20.5 26 24 C26.6 27.5 33 30.5 33 37.5 H15 C15 30.5 21.4 27.5 22 24 C21.4 20.5 15 17.5 15 10.5 Z";
const SAND_TOP = "M17.8 14 H30.2 C29.7 18 26 20.5 24 22.3 C22 20.5 18.3 18 17.8 14 Z";
const SAND_LOW = "M18 36.5 C19 33 21.2 31.5 24 31.5 C26.8 31.5 29 33 30 36.5 Z";
// Line layer: sand shares the glass walls (no second outline beside them) and the caps are a little taller
// and overlap the glass ends, so the fun style keeps its navy ink low. The glass is a little wider at the waist so its two walls don't merge.
const GLASS_L = "M13.5 10.5 H34.5 C34.5 17.5 28 20.5 27.5 24 C28 27.5 34.5 30.5 34.5 37.5 H13.5 C13.5 30.5 20 27.5 20.5 24 C20 20.5 13.5 17.5 13.5 10.5 Z";
const SAND_TOP_L = "M17.18 19 C18.19 20.2 19.19 21.26 19.83 22.3 H28.17 C28.81 21.26 29.81 20.2 30.82 19 Z";
const SAND_LOW_L = "M14.28 33.5 C13.8 34.68 13.5 36 13.5 37.5 H34.5 C34.5 36 34.2 34.68 33.72 33.5 C31.72 31.3 26 31 24 31 C22 31 16.28 31.3 14.28 33.5 Z";
// Caps stay inside a 23-unit circle round the pivot (24, 24), so the flip never clips them.
const capL = (y, h, dx) => `M${24 - dx} ${y} H${24 + dx} A${h / 2} ${h / 2} 0 0 1 ${24 + dx} ${y + h} H${24 - dx} A${h / 2} ${h / 2} 0 0 1 ${24 - dx} ${y} Z`;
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
    <path class="s lt" d="${GLASS_L}"/><path class="s" d="${SAND_TOP_L}"/><path class="s" d="${SAND_LOW_L}"/>
    <rect data-part="stream" class="lit" x="23.2" y="22.5" width="1.6" height="9.5" rx=".8" opacity="0"/>
    <path class="s" d="${capL(4, 7, 10)}"/><path class="s" d="${capL(37, 7, 10)}"/></g>`,
  parts: { hourglass: null, stream: "hourglass" },
  motion: [
    { verb: "spin", part: "hourglass", pivot: [24, 24], turns: 1, duration: 1000, sound: "whoosh" },
    { verb: "light", glow: "stream", delay: 1150, hold: 700, tone: "none" },
  ],
  pen: { 0: [11.6, 7.2], 1: "M29.52 20.65 L18.48 20.65", 2: "M33.57 35.51 L30.42 34.88 Q28.31 34.46 26.15 34.36 Q24 34.25 21.85 34.36 Q19.69 34.46 17.58 34.88 L14.43 35.51", 4: "M36.2 7.5 L11.8 7.5", 5: "M36.2 40.5 L11.8 40.5" },
};
