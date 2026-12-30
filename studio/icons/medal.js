import { solid } from "./kit.js";
const C = { base: "#FF9F1C", shade: "#D97706", light: "#FFE6B3", ribbon: "#3E7BFA", ribbonShade: "#2A5BD0", ribbon2: "#FF4F64" };
// Two ribbon straps cross above the medal; the medal hangs from a little ring at their tip.
const STRAP_L = "M12.6 4 H17.6 A1 1 0 0 1 18.5 4.6 L27.5 23 H20 L11.7 5.4 A1 1 0 0 1 12.6 4 Z";
const STRAP_R = "M30.4 4 H35.4 A1 1 0 0 1 36.3 5.4 L28 23 H20.5 L29.5 4.6 A1 1 0 0 1 30.4 4 Z";
const LOOP = `x="20.5" y="20" width="7" height="4.5" rx="2"`;
const DISC = "M13.5 32.5 A10.5 10.5 0 0 1 34.5 32.5 A10.5 10.5 0 0 1 13.5 32.5 Z";
const FACE = "M17 32.5 A7 7 0 0 1 31 32.5 A7 7 0 0 1 17 32.5 Z";
const star = (cx, cy, R, r = R * 0.45) => "M" + Array.from({ length: 10 }, (_, i) => {
  const a = -Math.PI / 2 + (i * Math.PI) / 5, q = i % 2 ? r : R;
  return `${(cx + q * Math.cos(a)).toFixed(2)} ${(cy + q * Math.sin(a)).toFixed(2)}`;
}).join(" L") + " Z";
const STAR = star(24, 33, 4.2);
export default {
  name: "medal", label: "Medal", group: "Celebration", story: "Medal swings proudly on its ribbon", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="medal">
    <path d="${STRAP_L}" fill="${C.ribbonShade}"/>
    <path class="dt" d="M14.6 4 L22.6 21" fill="none" stroke="${C.ribbon2}" stroke-width="1.6"/>
    <path d="${STRAP_R}" fill="${C.ribbon}"/>
    <path class="dt" d="M33.4 4 L25.4 21" fill="none" stroke="${C.ribbon2}" stroke-width="1.6"/>
    <g data-part="disc">
      <rect ${LOOP} fill="${C.shade}"/>
      ${solid(DISC, C, 1.4)}
      <path d="${FACE}" fill="${C.light}"/>
      <path d="${STAR}" fill="${C.base}"/>
      <path class="hl" d="M16 29 A9 9 0 0 1 20 24.6" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="2" stroke-linecap="round"/></g></g>
</svg>`,
  glyph: `
  <g data-part="medal">
    <path d="${STRAP_L}"/>
    <path class="gap" d="${STRAP_R}"/><path d="${STRAP_R}"/>
    <g data-part="disc">
      <rect class="gap" ${LOOP}/><rect ${LOOP}/>
      <path class="gap" d="${DISC}"/><path d="${DISC}"/>
      <path class="ko" d="${FACE}"/><path d="${STAR}"/></g></g>`,
  line: `
  <g data-part="medal">
    <path class="s" d="${STRAP_L}"/><path class="s" d="${STRAP_R}"/>
    <g data-part="disc">
      <rect class="s" ${LOOP}/>
      <path class="s" d="${DISC}"/>
      <path class="s lt" d="${FACE}"/><path class="dt" d="${STAR}"/></g></g>`,
  parts: { medal: null, disc: "medal" },
  motion: [{ verb: "ring", part: "medal", pivot: [24, 4], style: "swing", amp: 7, cycles: 3, tone: "tick", lag: { part: "disc", pivot: [24, 22], amp: 12 } }],
  pen: { 0: "M14.76 4.31 L23.88 23.3", 1: "M24.12 23.3 L33.24 4.31", 3: [27.8, 5.6], 4: 0 },
};
