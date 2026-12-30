import { solid } from "./kit.js";
const C = { base: "#FF5470", shade: "#D63052", yellow: "#FFC83D", blue: "#38B6FF", cloud: "#F4F8FF", cloudShade: "#C9D8F0" };
const f = (v) => +v.toFixed(2);
const CX = 24, CY = 33;
// A half-ring band between radius R (outside) and r (inside), standing on the line y = CY.
const band = (R, r) => `M${f(CX - R)} ${CY} A${R} ${R} 0 0 1 ${f(CX + R)} ${CY} H${f(CX + r)} A${r} ${r} 0 0 0 ${f(CX - r)} ${CY} Z`;
const RADII = [20, 14.6, 9.2, 3.8];
const BANDS = [0, 1, 2].map((i) => band(RADII[i], RADII[i + 1]));
// A thin shine along the middle of each band; they light one after another.
const MID = [0, 1, 2].map((i) => (RADII[i] + RADII[i + 1]) / 2);
const SHINES = MID.map((m) => band(m + 0.8, m - 0.8));
// In the glyph and line layers the shine is a row of three lights along the band (no extra parallel lines).
const ANGLES = [[215, 270, 325], [242, 298], [270]]; // staggered, so lights never line up across bands
const LIGHTS = MID.map((m, i) => ANGLES[i].map((a) => { const t = (a * Math.PI) / 180; return [f(CX + m * Math.cos(t)), f(CY + m * Math.sin(t))]; }));
// Outline of a puffy cloud: circles left to right; the first and last sit on the flat base line.
const puff = (cs) => {
  const meet = ([x1, y1, r1], [x2, y2, r2]) => {
    const dx = x2 - x1, dy = y2 - y1, d = Math.hypot(dx, dy), a = (d * d + r1 * r1 - r2 * r2) / (2 * d), h = Math.sqrt(r1 * r1 - a * a);
    const px = x1 + (a * dx) / d, py = y1 + (a * dy) / d, ox = (h * dy) / d, oy = (-h * dx) / d;
    return py + oy < py - oy ? [px + ox, py + oy] : [px - ox, py - oy];
  };
  const a = cs[0], z = cs[cs.length - 1];
  const pts = [[a[0], a[1] + a[2]], ...cs.slice(1).map((c, i) => meet(cs[i], c)), [z[0], z[1] + z[2]]];
  const ang = (p, c) => Math.atan2(p[1] - c[1], p[0] - c[0]);
  let d = `M${f(pts[0][0])} ${f(pts[0][1])}`;
  cs.forEach((c, i) => {
    let span = ang(pts[i + 1], c) - ang(pts[i], c);
    while (span < 0) span += 2 * Math.PI;
    d += ` A${c[2]} ${c[2]} 0 ${span > Math.PI ? 1 : 0} 1 ${f(pts[i + 1][0])} ${f(pts[i + 1][1])}`;
  });
  return `${d} Z`;
};
const CLOUDS = `${puff([[8, 35, 4], [14, 32, 6], [19, 35.5, 3.5]])} ${puff([[29, 35.5, 3.5], [34, 32, 6], [40, 35, 4]])}`;
const SH = ["shineA", "shineB", "shineC"];
export default {
  name: "rainbow", label: "Rainbow", group: "Weather & nature", story: "Bands light up one by one", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <path d="${BANDS[0]}" fill="${C.base}"/><path d="${BANDS[1]}" fill="${C.yellow}"/><path d="${BANDS[2]}" fill="${C.blue}"/>
  ${SHINES.map((d, i) => `<path data-part="${SH[i]}" d="${d}" fill="#fff" fill-opacity=".75" opacity="0"/>`).join("")}
  ${solid(CLOUDS, { base: C.cloud, shade: C.cloudShade }, 1.4)}
</svg>`,
  glyph: `
  <path d="${BANDS[0]}"/><path class="gap" d="${BANDS[1]}"/><path class="t2" d="${BANDS[1]}"/><path class="gap" d="${BANDS[2]}"/><path d="${BANDS[2]}"/>
  ${LIGHTS.map((ps, i) => `<g data-part="${SH[i]}" opacity="0">${ps.map(([x, y]) => `<circle class="lit" cx="${x}" cy="${y}" r="1.4"/>`).join("")}</g>`).join("")}
  <path class="gap" d="${CLOUDS}"/><path d="${CLOUDS}"/>`,
  line: `
  <path class="s" d="${BANDS[0]}"/><path class="s lt" d="${BANDS[1]}"/><path class="s" d="${BANDS[2]}"/>
  ${LIGHTS.map((ps, i) => `<g data-part="${SH[i]}" opacity="0">${ps.map(([x, y]) => `<circle class="dot" cx="${x}" cy="${y}" r="1"/>`).join("")}</g>`).join("")}
  <path class="s lt" d="${CLOUDS}"/>`,
  parts: { shineA: null, shineB: null, shineC: null },
  motion: [{ verb: "light", sequence: SH, fill: true, hold: 500, tone: "none", sfx: "sparkle" }],
  pen: { 0: "M6.64 32.16 L7.05 29.92 Q7.32 28.4 7.87 26.95 Q8.41 25.49 9.22 24.17 L9.35 23.95 Q10.16 22.62 11.2 21.47 Q12.23 20.32 13.46 19.37 Q14.69 18.42 16.07 17.72 L16.3 17.6 Q17.68 16.9 19.17 16.46 Q20.66 16.03 22.2 15.88 L22.33 15.86 Q24 15.7 25.67 15.86 L25.8 15.88 Q27.34 16.03 28.83 16.46 Q30.32 16.9 31.7 17.6 L31.93 17.72 Q33.31 18.42 34.54 19.37 Q35.77 20.32 36.8 21.47 Q37.84 22.62 38.65 23.95 L38.78 24.17 Q39.59 25.49 40.13 26.95 Q40.68 28.4 40.95 29.92 L41.36 32.16", 1: "M11.91 32.43 L12.89 29.34 Q13.52 27.37 14.8 25.75 Q16.07 24.12 17.83 23.04 Q19.59 21.95 21.61 21.55 L21.73 21.52 Q23.88 21.1 26.03 21.48 Q28.18 21.86 30.06 22.99 L30.16 23.05 Q31.93 24.12 33.2 25.75 Q34.48 27.37 35.11 29.34 L36.09 32.43" },
};
