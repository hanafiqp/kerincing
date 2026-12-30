import { solid } from "./kit.js";
const C = { base: "#FF4F7B", shade: "#D9305D", light: "#FFDCE5", line: "#FFF6F8" };
// A heart with a pulse line across it. The tall spike of the trace kicks up on every beat.
const HEART = "M24 41 C17 35.5 6 28.5 6 18.5 A9.5 9.5 0 0 1 24 14 A9.5 9.5 0 0 1 42 18.5 C42 28.5 31 35.5 24 41 Z";
const FLAT_L = [[10, 25], [15.5, 25], [17.5, 22], [19.5, 25], [21.5, 25]];
const SPIKE = [[21.5, 25], [24.5, 13.5], [27.5, 32], [29.5, 25]];
const FLAT_R = [[29.5, 25], [38, 25]];
const path = (pts) => "M" + pts.map((p) => p.join(" ")).join(" L");
// Glyph: the trace as a knocked-out band of round-capped bars (the glyph layer has fills only).
const band = (pts, w) => pts.slice(1).map((p, i) => {
  const [x1, y1] = pts[i], [x2, y2] = p;
  const len = Math.hypot(x2 - x1, y2 - y1), a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI;
  return `<rect class="ko" x="${x1 - w / 2}" y="${y1 - w / 2}" width="${(len + w).toFixed(2)}" height="${w}" rx="${w / 2}" transform="rotate(${a.toFixed(2)} ${x1} ${y1})"/>`;
}).join("");
const trace = (pts, color) => `<path d="${path(pts)}" fill="none" stroke="${color}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>`;
export default {
  name: "heart-rate", label: "Heart rate", group: "Health", story: "Pulse spikes as the heart beats", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="heart">${solid(HEART, C, 1.6)}
    <path class="hl" d="M11 21 A6 6 0 0 1 15 14.5" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="2" stroke-linecap="round"/></g>
  ${trace(FLAT_L, C.line)}${trace(FLAT_R, C.line)}
  <g data-part="spike">${trace(SPIKE, C.line)}</g>
</svg>`,
  glyph: `
  <g data-part="heart"><path d="${HEART}"/></g>
  ${band(FLAT_L, 2.6)}${band(FLAT_R, 2.6)}
  <g data-part="spike">${band(SPIKE, 2.6)}</g>`,
  line: `
  <g data-part="heart"><path class="s" d="${HEART}"/></g>
  <path d="${path(FLAT_L)}"/><path d="${path(FLAT_R)}"/>
  <g data-part="spike"><path d="${path(SPIKE)}"/></g>`,
  parts: { heart: null, spike: null },
  motion: [
    { verb: "pop", sfx: "heartbeat", part: "heart", scale: 1.08, beats: 2, gap: 140, tone: "none" },
    { verb: "pop", part: "spike", scale: 1.45, beats: 2, gap: 140, origin: "50% 62%", tone: "none" },
  ],
  pen: { 0: [73.4, 7.4] },
};
