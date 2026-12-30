import { solid } from "./kit.js";
const C = { base: "#FF4D6D", shade: "#D62F50", light: "#FFD3DC" };
// Two round lobes, a soft rounded tip at the bottom.
const HEART = "M24 13.5 C21 8 13.5 6.8 9 10.6 C4.4 14.5 4.8 21.6 9.4 26.6 C13.8 31.4 19.6 35.8 22.1 38.4 Q24 40.4 25.9 38.4 C28.4 35.8 34.2 31.4 38.6 26.6 C43.2 21.6 43.6 14.5 39 10.6 C34.5 6.8 27 8 24 13.5 Z";
const SHINE = "M10.4 18.5 A3.8 2.4 -50 1 1 15.6 12.6 A3.8 2.4 -50 1 1 10.4 18.5 Z";
// Two beats: the outer group pumps, then the inner one pumps again.
export default {
  name: "heart", label: "Heart", group: "Interface", story: "Heart pumps: ba-dum, ba-dum", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="beat"><g data-part="pump">${solid(HEART, C, 1.8)}
    <path d="${SHINE}" fill="#fff" opacity=".8"/>
    <circle class="dt" cx="17.5" cy="12" r="1.2" fill="#fff" opacity=".8"/></g></g>
</svg>`,
  glyph: `
  <g data-part="beat"><g data-part="pump"><path d="${HEART}"/><path class="ko dt" d="${SHINE}"/></g></g>`,
  line: `
  <g data-part="beat"><g data-part="pump"><path class="s" d="${HEART}"/><path class="s lt dt" d="${SHINE}"/></g></g>`,
  parts: { beat: null, pump: "beat" },
  motion: [
    { verb: "pop", sfx: "heartbeat", part: "beat", scale: 1.16, beats: 2, gap: 120, tone: "beat" },
  ],
  pen: { 0: [84.2, 7.4] },
};
