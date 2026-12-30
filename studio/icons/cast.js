import { solid, gloss } from "./kit.js";
const C = { base: "#5B6CFF", shade: "#3D4CD1", light: "#E3E8FF", glow: "#FFF1A8" };
const f = (n) => +n.toFixed(2);
const disc = (cx, cy, r) => `M${cx - r} ${cy} A${r} ${r} 0 1 0 ${cx + r} ${cy} A${r} ${r} 0 1 0 ${cx - r} ${cy} Z`;
// A thick arc around (cx, cy) from r1 to r2, from angle a0 to a1 (deg, 0 = right, -90 = up), round ends.
const arcBand = (cx, cy, r1, r2, a0, a1) => {
  const P = (r, d) => { const t = (d * Math.PI) / 180; return `${f(cx + r * Math.cos(t))} ${f(cy + r * Math.sin(t))}`; };
  const c = (r2 - r1) / 2;
  return `M${P(r2, a0)} A${r2} ${r2} 0 0 1 ${P(r2, a1)} A${c} ${c} 0 0 1 ${P(r1, a1)} A${r1} ${r1} 0 0 0 ${P(r1, a0)} A${c} ${c} 0 0 1 ${P(r2, a0)} Z`;
};
// A screen with the cast signal rising from its bottom-left corner.
const BODY = "M8 8 H40 A4 4 0 0 1 44 12 V36 A4 4 0 0 1 40 40 H8 A4 4 0 0 1 4 36 V12 A4 4 0 0 1 8 8 Z";
const SCREEN = `x="8" y="12" width="32" height="24" rx="2"`;
const O = [12.5, 31.5];
const DOT = disc(O[0], O[1], 2.8);
const ARC1 = arcBand(O[0], O[1], 6.2, 10.2, -90, 0);
const ARC2 = arcBand(O[0], O[1], 13.2, 17.2, -90, 0);
export default {
  name: "cast", label: "Cast", group: "Media controls", story: "Signal ripples out, the screen lights up", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(BODY, C, 1.6)}${gloss(9, 9.4, 10)}
  <rect ${SCREEN} fill="${C.light}"/>
  <rect data-part="glow" ${SCREEN} fill="${C.glow}" opacity="0"/>
  <path data-part="dot" d="${DOT}" fill="${C.base}"/>
  <path data-part="arc1" d="${ARC1}" fill="${C.base}"/>
  <path data-part="arc2" d="${ARC2}" fill="${C.base}"/>
</svg>`,
  glyph: `
  <path d="${BODY}"/><rect class="ko" ${SCREEN}/>
  <rect data-part="glow" class="lit" ${SCREEN} opacity="0"/>
  <path data-part="dot" d="${DOT}"/>
  <path data-part="arc1" d="${ARC1}"/>
  <path data-part="arc2" d="${ARC2}"/>`,
  line: `
  <path class="s" d="${BODY}"/><rect class="s lt" ${SCREEN}/>
  <rect data-part="glow" class="lit" ${SCREEN} opacity="0"/>
  <path data-part="dot" class="s" d="${DOT}"/>
  <path data-part="arc1" class="s" d="${ARC1}"/>
  <path data-part="arc2" class="s" d="${ARC2}"/>`,
  parts: { glow: null, dot: null, arc1: null, arc2: null },
  motion: [
    { verb: "pop", part: "dot", scale: 1.35, tone: "none" },
    { verb: "pop", part: "arc1", scale: 1.15, origin: "0% 100%", delay: 110, tone: "none" },
    { verb: "pop", part: "arc2", scale: 1.1, origin: "0% 100%", delay: 220, sfx: "success" },
    { verb: "light", glow: "glow", delay: 380, hold: 320, tone: "none" },
  ],
  pen: { 0: [39.8, 7.4], 1: 0, 4: "M11.85 23.03 L14.58 23.72 Q15.97 24.07 17.13 24.89 Q18.3 25.7 19.11 26.87 Q19.93 28.03 20.28 29.42 L20.97 32.15", 5: "M11.84 16.05 L16.97 17.17 Q18.38 17.48 19.65 18.16 Q20.92 18.84 22.04 19.75 Q23.15 20.66 24.08 21.76 Q25.01 22.87 25.71 24.12 Q26.41 25.38 26.87 26.75 Q27.32 28.12 27.5 29.55 L27.85 32.18" },
};
