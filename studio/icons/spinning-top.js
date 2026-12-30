import { solid, gloss } from "./kit.js";
const C = { base: "#22B8D6", shade: "#0E90AE", light: "#D2F4FB", wood: "#FFC14D", woodShade: "#D9961E" };
// A classic top: a knob handle, a wide body with a cream band, a point at the bottom.
const HANDLE = "M21 14.4 V7 A3 3 0 0 1 27 7 V14.4 Z";
const BODY = "M7 21 Q7 13.5 24 13.5 Q41 13.5 41 21 L26.2 40.6 Q24 43.4 21.8 40.6 Z";
const BAND = "M7.2 19.5 Q24 25 40.8 19.5 L41 21 L37.9 25.1 Q24 31 10.1 25.1 L7 21 Z";
// Whirl marks under the shoulders: they show while it hums.
const WHIRL = ["M5.5 30 Q7.5 36.5 14.5 39.5", "M42.5 30 Q40.5 36.5 33.5 39.5"];
export default {
  name: "spinning-top", label: "Spinning top", group: "Games & toys", story: "Top hums and wobbles on its point", color: C.base, accent: C.wood,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="whirl" opacity="0" fill="none" stroke="${C.shade}" stroke-width="2" stroke-linecap="round">${WHIRL.map((d) => `<path d="${d}"/>`).join("")}</g>
  <g data-part="top">
    <path d="${HANDLE}" fill="${C.wood}"/><rect class="dt" x="21" y="10.2" width="6" height="1.4" fill="${C.woodShade}"/>
    ${solid(BODY, C, 1.4)}
    <path d="${BAND}" fill="${C.light}"/>
    <path class="dt" d="M14 29.2 Q24 33 34 29.2" fill="none" stroke="${C.shade}" stroke-width="1.6" stroke-linecap="round"/>
    ${gloss(13, 15.6, 7)}</g>
</svg>`,
  glyph: `
  <g data-part="whirl" opacity="0"><path d="M4.6 30.2 L6.4 29.8 Q8.3 35.6 14.8 38.5 L14.2 40.4 Q6.7 37.3 4.6 30.2 Z"/><path d="M43.4 30.2 L41.6 29.8 Q39.7 35.6 33.2 38.5 L33.8 40.4 Q41.3 37.3 43.4 30.2 Z"/></g>
  <g data-part="top"><path d="${HANDLE}"/><path class="gap" d="${BODY}"/><path d="${BODY}"/><path class="ko" d="M8.8 21 Q24 26 39.2 21 L37.4 23.4 Q24 28.8 10.6 23.4 Z"/></g>`,
  line: `
  <g data-part="whirl" opacity="0">${WHIRL.map((d) => `<path d="${d}"/>`).join("")}</g>
  <g data-part="top"><path class="s ac" d="${HANDLE}"/><path class="s" d="${BODY}"/><path class="s lt" d="${BAND}"/></g>`,
  parts: { whirl: null, top: null },
  // A flat drawing cannot turn about its own upright axis, so the spin is told by a precession wobble
  // about the point, whirl marks, and a low hum.
  motion: [
    { verb: "ring", part: "top", pivot: [24, 42.6], style: "swing", amp: 7, cycles: 4, tone: "none" },
    { verb: "light", glow: "whirl", hold: 900, tone: "hum" },
  ],
  pen: { 3: [29.6, 6.8], 4: "M40.12 22.34 L32.77 24.03 Q29.93 24.69 27.03 24.92 Q24.13 25.15 21.22 24.93 L21.1 24.92 Q18.07 24.69 15.11 24.01 L7.88 22.34" },
};
