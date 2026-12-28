const C = { base: "#4A7FB5", shade: "#30608F", light: "#D6E6F5", cab: "#FF8A5B" };
// Wheel on an A-frame. Cabins are round pods, so they look the same as the wheel turns.
const R = 14, CX = 24, CY = 20;
const at = (deg) => [CX + R * Math.cos((deg * Math.PI) / 180), CY + R * Math.sin((deg * Math.PI) / 180)].map((v) => +v.toFixed(2));
const KEPT = [-90, 30, 150], SMALL = [-30, 90, 210];
const cab = (deg, cls = "") => { const [x, y] = at(deg); return `<circle${cls} cx="${x}" cy="${y}" r="3" fill="${C.cab}"/>`; };
const spoke = (deg) => { const [x, y] = at(deg); return `<line class="dt" x1="${CX}" y1="${CY}" x2="${x}" y2="${y}" stroke="${C.base}" stroke-width="1.6"/>`; };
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
  parts: { wheel: null },
  motion: [{ verb: "spin", part: "wheel", pivot: [24, 20], turns: 1, duration: 1800, sound: "none" }],
};
