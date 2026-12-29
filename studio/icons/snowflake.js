import { solid } from "./kit.js";
const C = { base: "#22B4E6", shade: "#1388B5", light: "#D2F3FF" };
const f = (v) => +v.toFixed(2);
// Six arms (width W, round tips) as one outline, so the line layer has no crossing strokes.
const W = 6, R = W / 2, L = 16.5, ARMS = [0, 1, 2, 3, 4, 5].map((k) => -90 + 60 * k);
const P = (d, a, off = 0) => { const t = (a * Math.PI) / 180; return `${f(24 + d * Math.cos(t) - off * Math.sin(t))} ${f(24 + d * Math.sin(t) + off * Math.cos(t))}`; };
const STAR = `M${P(W, -120)} ${ARMS.map((a) => `L${P(L, a, -R)} A${R} ${R} 0 0 1 ${P(L, a, R)} L${P(W, a + 30)}`).join(" ")} Z`;
// Line layer: wider arms (W 7), same tips and hub.
const W_L = 7, R_L = W_L / 2;
const STAR_L = `M${P(W_L, -120)} ${ARMS.map((a) => `L${P(L, a, -R_L)} A${R_L} ${R_L} 0 0 1 ${P(L, a, R_L)} L${P(W_L, a + 30)}`).join(" ")} Z`;
const HUB = `M21.2 24 A2.8 2.8 0 1 0 26.8 24 A2.8 2.8 0 1 0 21.2 24 Z`;
// A V-shaped twig on each arm: decoration.
const twig = (a) => `M${P(13.8, a, -5.2)} L${P(9.4, a)} L${P(13.8, a, 5.2)}`;
const TWIGS = ARMS.map(twig).join(" ");
export default {
  name: "snowflake", label: "Snowflake", group: "Weather & nature", story: "Snowflake twirls round and settles", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="flake">
    <path class="dt" d="${TWIGS}" fill="none" stroke="${C.base}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    ${solid(STAR, C, 1.4)}
    <path d="${HUB}" fill="${C.light}"/></g>
</svg>`,
  glyph: `
  <g data-part="flake">
    ${ARMS.map((a) => { const t = (a * Math.PI) / 180; return `<path class="dt" d="M${P(13.8, a, -6.5)} L${P(9.4, a, -1.3)} L${P(9.4, a, 1.3)} L${P(13.8, a, 6.5)} L${P(15.3, a, 5.2)} L${P(11.8, a, 0)} L${P(15.3, a, -5.2)} Z"/>`; }).join("")}
    <path d="${STAR}"/><path class="ko" d="${HUB}"/></g>`,
  line: `
  <g data-part="flake"><path class="s" d="${STAR_L}"/><path class="s lt" d="${HUB}"/></g>`,
  parts: { flake: null },
  motion: [{ verb: "spin", part: "flake", pivot: [24, 24], turns: 0.5, duration: 1500, sound: "whoosh" }],
};
