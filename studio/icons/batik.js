import { solid } from "./kit.js";
const C = { base: "#4C72D9", shade: "#2F51AE", light: "#F3E6CC", pole: "#E9C47E", poleShade: "#BE9448" };
// A batik cloth hung over a bamboo pole to dry, with one big kawung motif:
// four oval petals around a centre, the oldest Javanese batik pattern, in indigo (nila) and cream.
const CLOTH = "M11 8.5 H37 V39 A2.5 2.5 0 0 1 34.5 41.5 H13.5 A2.5 2.5 0 0 1 11 39 Z";
const POLE = `x="4" y="6" width="40" height="4.5" rx="2.25"`;
// One lens-shaped petal from r0 to r1 out of the centre, along angle a.
const petal = (cx, cy, a, r0 = 2.6, r1 = 10.2, R = 4.3) => {
  const c = Math.cos((a * Math.PI) / 180), s = Math.sin((a * Math.PI) / 180);
  const x0 = (cx + c * r0).toFixed(2), y0 = (cy + s * r0).toFixed(2), x1 = (cx + c * r1).toFixed(2), y1 = (cy + s * r1).toFixed(2);
  return `M${x0} ${y0} A${R} ${R} 0 0 1 ${x1} ${y1} A${R} ${R} 0 0 1 ${x0} ${y0} Z`;
};
const KAWUNG = [45, 135, 225, 315].map((a) => petal(24, 25, a)).join(" ");
const SMALL = (cx, cy) => [45, 135, 225, 315].map((a) => petal(cx, cy, a, 0.8, 3.4, 1.5)).join(" ");
export default {
  name: "batik", label: "Batik", group: "Indonesia", story: "Batik cloth sways on the drying pole", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="cloth">${solid(CLOTH, C, 1.4)}
    <rect class="dt" x="11" y="12" width="26" height="1.8" fill="${C.shade}"/>
    <rect class="dt" x="11" y="36" width="26" height="1.8" fill="${C.shade}"/>
    <path d="${KAWUNG}" fill="${C.light}"/>
    <circle class="dt" cx="24" cy="25" r="1.1" fill="${C.light}"/>
    <path class="dt" d="${SMALL(15, 17.5)} ${SMALL(33, 17.5)} ${SMALL(15, 32.5)} ${SMALL(33, 32.5)}" fill="${C.light}" opacity=".7"/></g>
  <rect class="sh" ${POLE} fill="${C.poleShade}" transform="translate(0 1.2)"/>
  <rect ${POLE} fill="${C.pole}"/>
  <rect class="dt" x="17" y="6" width="1.6" height="4.5" fill="${C.poleShade}"/><rect class="dt" x="31" y="6" width="1.6" height="4.5" fill="${C.poleShade}"/>
</svg>`,
  glyph: `
  <g data-part="cloth"><path d="${CLOTH}"/><path class="ko" d="${KAWUNG}"/>
    <rect class="ko dt" x="11" y="36" width="26" height="1.8"/></g>
  <rect class="gap" ${POLE}/><rect ${POLE}/>`,
  line: `
  <g data-part="cloth"><path class="s" d="${CLOTH}"/><path class="s lt" d="${KAWUNG}"/></g>
  <rect class="s lt" ${POLE}/>`,
  parts: { cloth: null },
  motion: [{ verb: "ring", sfx: "rustle", part: "cloth", pivot: [24, 8.5], amp: 6, cycles: 2, tone: "none" }],
  pen: { 0: [33.2, 7.4], 1: "M26.47 28.6 L27.5 29.06 Q28.52 29.52 28.99 30.55 L29.45 31.58 M20.4 27.47 L19.94 28.5 Q19.48 29.52 18.45 29.99 L17.42 30.45 M21.53 21.4 L20.5 20.94 Q19.48 20.48 19.01 19.45 L18.55 18.42 M27.6 22.53 L28.06 21.5 Q28.52 20.48 29.55 20.01 L30.58 19.55", 2: "M42.7 8.25 L5.3 8.25" },
};
