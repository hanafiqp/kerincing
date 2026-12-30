import { solid } from "./kit.js";
const C = { base: "#FF7A59", shade: "#D9583A", light: "#FFE6DC", wood: "#FFC93C", woodShade: "#D99A1A" };
// A rocking horse in profile, facing left, on a curved rocker. The rocker is cut from circles
// centred at (24, 10), so rocking about that point rolls it along the floor.
const ROCKER = "M5 37 A33 33 0 0 0 43 37 L43 30.6 A28 28 0 0 1 5 30.6 Z";
// Head, neck, body and both legs are one shape: fewer inner lines, so the coral stays the main color in fun.
const HORSE = "M18.6 2.8 L21.2 6.6 C26 8.8 27.6 13.6 27.8 19 H33.5 A5.5 5.5 0 0 1 39 24.5 L38.4 37 H31.2 L30.4 30 H21.6 L19.4 37 H11.8 L14.4 26 C15.4 22.6 16.4 20.8 16.2 18.6 C14 18.8 12.8 20.8 10.2 21 H8.4 C4.8 21 4 17 6.2 14.8 L13.4 7.4 C14.6 6.2 15.8 5.8 17 5.7 Z";
const MANE = "M20 4.6 C29 4 34.4 11 33.4 21.5 H24 Z";
const TAIL = "M36.6 19.4 C42.6 18.6 45.6 23.4 43.6 28.6 C42 26.8 40 26.2 37 26.4 Z";
const SADDLE = "M29 19 H35.4 V22 A2 2 0 0 1 33.4 24 H31 A2 2 0 0 1 29 22 Z";
export default {
  name: "rocking-horse", label: "Rocking horse", group: "Games & toys", story: "Horse rocks to and fro, neighing", color: C.base, accent: C.wood,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="horse">
    <path d="${TAIL}" fill="${C.wood}"/><path d="${MANE}" fill="${C.wood}"/>
    ${solid(HORSE, C, 1.2)}
    <path class="dt" d="${SADDLE}" fill="${C.light}"/>
    <circle cx="15" cy="11.4" r="1.5" fill="#1B2340"/><circle class="dt" cx="8" cy="16.6" r=".9" fill="${C.shade}"/>
    ${solid(ROCKER, { base: C.wood, shade: C.woodShade }, 1.2)}</g>
</svg>`,
  glyph: `
  <g data-part="horse"><path d="${TAIL}"/><path d="${MANE}"/>
    <path class="gap" d="${HORSE}"/><path d="${HORSE}"/>
    <path class="ko dt" d="${SADDLE}"/><circle class="ko" cx="15" cy="11.4" r="1.6"/>
    <path class="gap" d="${ROCKER}"/><path d="${ROCKER}"/></g>`,
  line: `
  <g data-part="horse"><path class="s ac" d="${TAIL}"/><path class="s ac" d="${MANE}"/>
    <path class="s" d="${HORSE}"/><circle class="dot" cx="15" cy="11.6" r="1.3"/>
    <path class="s ac" d="${ROCKER}"/></g>`,
  parts: { horse: null },
  motion: [{ verb: "ring", part: "horse", pivot: [24, 10], style: "swing", amp: 9, cycles: 3, tone: "none", sfx: "neigh" }],
  pen: { 2: [117.8, 7.4], 4: "M4.58 34.11 L9.66 36.85 Q11.49 37.84 13.44 38.56 Q15.38 39.28 17.41 39.73 Q19.44 40.18 21.51 40.34 L21.65 40.35 Q23.86 40.53 26.07 40.37 L26.21 40.36 Q28.28 40.22 30.32 39.79 Q32.35 39.36 34.3 38.65 L34.43 38.6 Q36.51 37.84 38.46 36.79 L43.42 34.11" },
};
