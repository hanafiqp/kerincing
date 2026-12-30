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
  pen: { 0: "M10.9 22.44 L10.9 22.37 Q11.05 21.19 11.42 20.05 L11.47 19.91 Q11.88 18.64 12.55 17.48 L12.63 17.35 Q13.3 16.19 14.19 15.19 L14.29 15.08 Q15.09 14.19 16.04 13.47 Q16.99 12.76 18.06 12.23 L18.33 12.1 Q19.4 11.57 20.55 11.26 Q21.7 10.95 22.89 10.87 L23.18 10.85 Q24.52 10.76 25.85 10.95 Q27.18 11.14 28.44 11.59 L28.58 11.65 Q29.84 12.1 30.97 12.81 L31.1 12.89 Q32.11 13.52 32.98 14.33 L33.04 14.38 Q33.86 15.15 34.53 16.04 Q35.2 16.93 35.7 17.93 L35.83 18.2 Q36.45 19.47 36.79 20.84 L36.86 21.13 Q37.13 22.22 37.19 23.33 Q37.24 24.45 37.1 25.56 L37.1 25.63 Q36.95 26.81 36.58 27.95 L36.53 28.09 Q36.12 29.36 35.45 30.52 L35.37 30.65 Q34.7 31.81 33.81 32.81 L33.71 32.92 Q32.91 33.81 31.96 34.53 Q31.01 35.24 29.94 35.77 L29.67 35.9 Q28.6 36.43 27.45 36.74 Q26.3 37.05 25.11 37.13 L24.82 37.15 Q23.48 37.24 22.15 37.05 Q20.82 36.86 19.56 36.41 L19.42 36.35 Q18.16 35.9 17.03 35.19 L16.9 35.11 Q15.89 34.48 15.02 33.67 Q14.14 32.85 13.44 31.89 L13.27 31.65 Q12.56 30.69 12.06 29.61 Q11.55 28.53 11.26 27.37 L11.14 26.87 Q10.87 25.78 10.81 24.67 Q10.76 23.55 10.9 22.44 Z" },
};
