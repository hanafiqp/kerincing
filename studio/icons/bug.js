import { solid } from "./kit.js";
const C = { base: "#34C26B", shade: "#22974F", light: "#D5F5E0", belly: "#FFB547", bellyShade: "#D98A1F" };
// A beetle seen from above, the software bug: head with feelers, six legs, two wing cases over an orange body.
// The wing cases flick open and the bug buzzes and shivers.
const disc = (cx, cy, r) => `M${cx - r} ${cy} A${r} ${r} 0 1 0 ${cx + r} ${cy} A${r} ${r} 0 1 0 ${cx - r} ${cy} Z`;
// A round-ended bar from (x1,y1) to (x2,y2): legs and feelers as fills (svg, glyph).
const bar = (x1, y1, x2, y2, w = 2.4) => {
  const L = Math.hypot(x2 - x1, y2 - y1), h = w / 2, nx = (-(y2 - y1) / L) * h, ny = ((x2 - x1) / L) * h;
  const f = (v) => +v.toFixed(2);
  return `M${f(x1 + nx)} ${f(y1 + ny)} L${f(x2 + nx)} ${f(y2 + ny)} A${h} ${h} 0 0 0 ${f(x2 - nx)} ${f(y2 - ny)} L${f(x1 - nx)} ${f(y1 - ny)} A${h} ${h} 0 0 0 ${f(x1 + nx)} ${f(y1 + ny)} Z`;
};
const LIMBS = [
  [21.5, 9, 17.5, 4.5], [26.5, 9, 30.5, 4.5],          // feelers
  [13, 22, 8, 19.5], [12.5, 29, 7, 29], [13, 35.5, 8.5, 39], // left legs
  [35, 22, 40, 19.5], [35.5, 29, 41, 29], [35, 35.5, 39.5, 39], // right legs
];
const HEAD = disc(24, 13, 5.5);
const BODY = "M24 16 C31 16 35.5 21 35.5 29 C35.5 37 30.5 42.5 24 42.5 C17.5 42.5 12.5 37 12.5 29 C12.5 21 17 16 24 16 Z";
const WING_L = "M23.4 17.2 V42.4 C17.4 42 12.5 36.6 12.5 29 C12.5 21.6 16.6 17.4 23.4 17.2 Z";
const WING_R = "M24.6 17.2 V42.4 C30.6 42 35.5 36.6 35.5 29 C35.5 21.6 31.4 17.4 24.6 17.2 Z";
export default {
  name: "bug", label: "Bug", group: "Security", story: "Wing cases flick open, bug buzzes", color: C.base, accent: C.belly,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="beetle">
    ${LIMBS.map((l) => `<path d="${bar(...l)}" fill="${C.shade}"/>`).join("")}
    ${solid(HEAD, C, 1)}
    ${solid(BODY, { base: C.belly, shade: C.bellyShade }, 1.6)}
    <g data-part="wingL">${solid(WING_L, C, 1.6)}<circle class="dt" cx="18" cy="26" r="2" fill="${C.light}" opacity=".7"/>
      <path class="hl" d="M15.5 27 C15.5 23 17 20.5 19.5 19.6" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width="1.8" stroke-linecap="round"/></g>
    <g data-part="wingR">${solid(WING_R, C, 1.6)}<circle class="dt" cx="30" cy="33" r="2" fill="${C.light}" opacity=".7"/></g>
  </g>
</svg>`,
  glyph: `
  <g data-part="beetle">
    ${LIMBS.map((l) => `<path d="${bar(...l)}"/>`).join("")}
    <path d="${HEAD}"/>
    <path class="gap" d="${BODY}"/><path class="t2" d="${BODY}"/>
    <g data-part="wingL"><path class="gap" d="${WING_L}"/><path d="${WING_L}"/></g>
    <g data-part="wingR"><path class="gap" d="${WING_R}"/><path d="${WING_R}"/></g>
  </g>`,
  line: `
  <g data-part="beetle">
    <path d="${LIMBS.map(([a, b, c, d]) => `M${a} ${b} L${c} ${d}`).join(" ")}"/>
    <path class="s" d="${HEAD}"/>
    <path class="s ac" d="${BODY}"/>
    <g data-part="wingL"><path class="s" d="${WING_L}"/></g>
    <g data-part="wingR"><path class="s" d="${WING_R}"/></g>
  </g>`,
  parts: { beetle: null, wingL: "beetle", wingR: "beetle" },
  motion: [
    { verb: "open", sfx: "buzz", part: "wingL", hinge: [22.5, 18], angle: 26, hold: 520 },
    { verb: "open", sfx: "none", part: "wingR", hinge: [25.5, 18], angle: -26, hold: 520 },
    { verb: "ring", part: "beetle", pivot: [24, 28], style: "rattle", amp: 3, tone: "none", delay: 150 },
  ],
  pen: {},
};
