import { solid, gloss } from "./kit.js";
const C = { base: "#D6409F", shade: "#A52A7A", light: "#F8CCE7", ok: "#3FD98A" };
const CARD = "M9 20 H37 A4 4 0 0 1 41 24 V38 A4 4 0 0 1 37 42 H9 A4 4 0 0 1 5 38 V24 A4 4 0 0 1 9 20 Z";
const KEYHOLE = "M13 24 A3.2 3.2 0 0 1 14.7 29.9 L15.5 35 H10.5 L11.3 29.9 A3.2 3.2 0 0 1 13 24 Z";
// Signal arcs as filled bands (the glyph layer has no strokes): centre (35, 18), 220..320 deg.
const arc = (r, w = 2.6) => {
  const p = (rr, a) => `${(35 + rr * Math.cos((a * Math.PI) / 180)).toFixed(2)} ${(18 + rr * Math.sin((a * Math.PI) / 180)).toFixed(2)}`;
  const o = r + w / 2, i = r - w / 2;
  return `M${p(o, 220)} A${o} ${o} 0 0 1 ${p(o, 320)} L${p(i, 320)} A${i} ${i} 0 0 0 ${p(i, 220)} Z`;
};
export default {
  name: "keycard", label: "Room keycard", group: "Front desk", story: "Card taps, lock blinks green", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="rays" opacity="0" fill="none" stroke="${C.base}" stroke-width="2.6" stroke-linecap="round">
    <path d="M30.4 14.1 A6 6 0 0 1 39.6 14.1"/><path d="M26.6 10.9 A11 11 0 0 1 43.4 10.9"/></g>
  <g data-part="card">${solid(CARD, C)}
    <rect class="dt" x="21" y="25" width="15" height="2.2" rx="1.1" fill="${C.light}"/>
    <rect class="dt" x="21" y="30" width="11" height="2.2" rx="1.1" fill="${C.light}" opacity=".7"/>
    <rect class="dt" x="21" y="35" width="15" height="2.2" rx="1.1" fill="${C.light}" opacity=".7"/>
    <path d="${KEYHOLE}" fill="${C.light}"/>
    <path data-part="lit" d="${KEYHOLE}" fill="${C.ok}" opacity="0"/>
    ${gloss(9, 22.5, 10)}</g>
</svg>`,
  glyph: `
  <g data-part="rays" opacity="0"><path d="${arc(6)}"/><path d="${arc(11)}"/></g>
  <g data-part="card"><path d="${CARD}"/><path class="ko" d="${KEYHOLE}"/>
    <rect class="ko dt" x="21" y="25" width="15" height="2.2" rx="1.1"/><rect class="ko dt" x="21" y="30" width="11" height="2.2" rx="1.1"/>
    <circle data-part="lit" cx="13" cy="27.2" r="1.5" opacity="0"/></g>`,
  line: `
  <g data-part="rays" opacity="0"><path d="M30.4 14.1 A6 6 0 0 1 39.6 14.1"/><path d="M26.6 10.9 A11 11 0 0 1 43.4 10.9"/></g>
  <g data-part="card"><path class="s" d="${CARD}"/><circle class="dot" cx="13" cy="27" r="2"/><path d="M13 28 V33.5"/>
    <path class="dt" d="M22 26 H35 M22 31 H31"/>
    <circle data-part="lit" class="lit" cx="13" cy="27" r="3.2" opacity="0"/></g>`,
  parts: { rays: null, card: null, lit: "card" },
  motion: [
    { verb: "press", part: "card", depth: 2 },
    { verb: "light", glow: "lit", rays: "rays", delay: 80, hold: 520, tone: "ping" },
  ],
  pen: { 2: [35.6, 7.4] },
};
