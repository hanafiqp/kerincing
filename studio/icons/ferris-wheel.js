const C = { base: "#4A7FB5", shade: "#30608F", light: "#D6E6F5", cab: "#FF8A5B" };
// Wheel on an A-frame. Cabins are round pods, so they look the same as the wheel turns.
const R = 14, CX = 24, CY = 20;
const at = (deg) => [CX + R * Math.cos((deg * Math.PI) / 180), CY + R * Math.sin((deg * Math.PI) / 180)].map((v) => +v.toFixed(2));
const KEPT = [-90, 30, 150], SMALL = [-30, 90, 210];
const cab = (deg, cls = "") => { const [x, y] = at(deg); return `<circle${cls} cx="${x}" cy="${y}" r="3" fill="${C.cab}"/>`; };
const spoke = (deg) => { const [x, y] = at(deg); return `<line class="dt" x1="${CX}" y1="${CY}" x2="${x}" y2="${y}" stroke="${C.base}" stroke-width="1.6"/>`; };
// A filled bar with round ends (the glyph layer has no strokes).
const bar = (x1, y1, x2, y2, w = 2.2) => { const L = Math.hypot(x2 - x1, y2 - y1), r = w / 2, nx = (-(y2 - y1) / L) * r, ny = ((x2 - x1) / L) * r, f = (v) => +v.toFixed(2);
  return `<path d="M${f(x1 + nx)} ${f(y1 + ny)} L${f(x2 + nx)} ${f(y2 + ny)} A${r} ${r} 0 0 0 ${f(x2 - nx)} ${f(y2 - ny)} L${f(x1 - nx)} ${f(y1 - ny)} A${r} ${r} 0 0 0 ${f(x1 + nx)} ${f(y1 + ny)} Z"/>`; };
const ring = (r1, r2) => `M${CX - r1} ${CY} A${r1} ${r1} 0 1 0 ${CX + r1} ${CY} A${r1} ${r1} 0 1 0 ${CX - r1} ${CY} Z M${CX - r2} ${CY} A${r2} ${r2} 0 1 1 ${CX + r2} ${CY} A${r2} ${r2} 0 1 1 ${CX - r2} ${CY} Z`;
export default {
  name: "ferris-wheel", label: "Ferris wheel", group: "Leisure", story: "Wheel turns, cabins glide round", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <path d="M13.5 41 L24 20 L34.5 41" fill="none" stroke="${C.shade}" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
  <g data-part="wheel">
    ${[...KEPT, ...SMALL].map(spoke).join("")}
    <circle class="dt" cx="${CX}" cy="${CY}" r="8" fill="none" stroke="${C.light}" stroke-width="1.6"/>
    <circle cx="${CX}" cy="${CY}" r="${R}" fill="none" stroke="${C.base}" stroke-width="2.8"/>
    <circle class="dt" cx="${CX}" cy="${CY}" r="2.4" fill="${C.shade}"/>
    ${KEPT.map((d) => cab(d)).join("")}${SMALL.map((d) => cab(d, ' class="dt"')).join("")}</g>
  <rect class="sh" x="6" y="41.2" width="36" height="3" rx="1.5" fill="${C.shade}"/>
  <rect x="6" y="40" width="36" height="3" rx="1.5" fill="${C.base}"/>
</svg>`,
  glyph: `
  ${bar(24, 20, 13.5, 41, 3.2)}${bar(24, 20, 34.5, 41, 3.2)}
  <g data-part="wheel">
    ${[...KEPT, ...SMALL].map((d) => { const [x, y] = at(d); return `<g class="dt">${bar(CX, CY, x, y, 1.6)}</g>`; }).join("")}
    <path d="${ring(15.4, 12.6)}"/><circle cx="${CX}" cy="${CY}" r="2.4"/>
    ${KEPT.map((d) => { const [x, y] = at(d); return `<circle class="gap" cx="${x}" cy="${y}" r="3"/><circle cx="${x}" cy="${y}" r="3"/>`; }).join("")}
    ${SMALL.map((d) => { const [x, y] = at(d); return `<g class="dt"><circle class="gap" cx="${x}" cy="${y}" r="3"/><circle cx="${x}" cy="${y}" r="3"/></g>`; }).join("")}</g>
  <rect x="6" y="40" width="36" height="3.4" rx="1.7"/>`,
  // Fun is drawn from this layer: the wheel is a filled disc with three spokes out to the cabins, so it reads blue, not navy.
  line: `
  <path d="M14 39.5 L24 20 L34 39.5"/>
  <g data-part="wheel">
    <circle class="s" cx="${CX}" cy="${CY}" r="${R + 1}"/>
    <path d="${KEPT.map((d) => { const r = (v) => +v.toFixed(2), a = (d * Math.PI) / 180; return `M${CX} ${CY} L${r(CX + 10.8 * Math.cos(a))} ${r(CY + 10.8 * Math.sin(a))}`; }).join(" ")}"/>
    <circle class="dot" cx="${CX}" cy="${CY}" r="1"/>
    ${KEPT.map((d) => { const [x, y] = at(d); return `<circle class="s lt" cx="${x}" cy="${y}" r="3.2"/>`; }).join("")}</g>
  <rect class="s" x="9" y="39" width="30" height="5" rx="2.5"/>`,
  parts: { wheel: null },
  motion: [{ verb: "spin", part: "wheel", pivot: [24, 20], turns: 1, duration: 1800, sound: "none", sfx: "music" }],
  pen: { 1: [81.8, 6.7], 7: "M37.7 41.5 L10.3 41.5" },
};
