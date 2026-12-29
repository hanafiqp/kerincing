const C = { base: "#FF8A1F", shade: "#D9680A", light: "#FFE6CC", band: "#FFF7EE" };
// Ring buoy: an orange ring with four light bands; the shade stays put while the ring turns.
const P = (deg, r) => [24 + r * Math.cos((deg * Math.PI) / 180), 24 + r * Math.sin((deg * Math.PI) / 180)].map((v) => v.toFixed(2)).join(" ");
const RING = "M6 24 A18 18 0 1 0 42 24 A18 18 0 1 0 6 24 Z M15.5 24 A8.5 8.5 0 1 1 32.5 24 A8.5 8.5 0 1 1 15.5 24 Z";
const BANDS = [-45, 45, 135, 225].map((c) => `M${P(c - 16, 18)} A18 18 0 0 1 ${P(c + 16, 18)} L${P(c + 16, 8.5)} A8.5 8.5 0 0 0 ${P(c - 16, 8.5)} Z`).join(" ");
const SECT = (r1, r2, h) => [-45, 45, 135, 225].map((c) => `M${P(c - h, r2)} A${r2} ${r2} 0 0 1 ${P(c + h, r2)} L${P(c + h, r1)} A${r1} ${r1} 0 0 0 ${P(c - h, r1)} Z`).join(" ");
export default {
  name: "swim-ring", label: "Swim ring", group: "Leisure", story: "Ring gives a quick spin", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <path class="sh" d="${RING}" fill="${C.shade}" transform="translate(0 2)"/>
  <g data-part="buoy">
    <path d="${RING}" fill="${C.base}"/>
    <path d="${BANDS}" fill="${C.band}"/>
    <circle class="dt" cx="24" cy="24" r="13.25" fill="none" stroke="${C.shade}" stroke-width="1.6" stroke-dasharray="3 2.6" opacity=".6"/></g>
  <path class="hl" d="M9.03 28 A15.5 15.5 0 0 1 9.43 18.7" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width="2.2" stroke-linecap="round"/>
</svg>`,
  glyph: `
  <g data-part="buoy"><path d="${RING}"/><path class="ko" d="${SECT(10.3, 16.3, 13)}"/></g>`,
  line: `
  <g data-part="buoy"><path class="s" d="${RING}"/><path class="s lt" d="${BANDS}"/></g>`,
  parts: { buoy: null },
  motion: [{ verb: "spin", part: "buoy", pivot: [24, 24], turns: 1, dir: -1, duration: 1000, sound: "whoosh" }],
};
