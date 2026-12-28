const C = { base: "#9150E0", shade: "#6A33B3", light: "#E5D5FA", metal: "#C9CED8", nib: "#4A4F5C" };
// Drawn upright, then tilted 45deg as a whole; the outer group is the moving part,
// so the slide runs along the page, not along the pen.
// The written squiggle: a wave under the nib's path, as a line and as a filled band (glyph has no strokes).
const W = (x) => 38 + 2.6 * Math.sin(((x - 8.5) / 7) * 2 * Math.PI);
const XS = Array.from({ length: 25 }, (_, i) => 8.5 + i * 0.5);
const pt = (x, dy = 0) => `${x} ${(W(x) + dy).toFixed(2)}`;
const INK_LINE = `M${XS.map((x) => pt(x)).join(" L")}`;
const INK_BAND = `M${XS.map((x) => pt(x, -1.1)).join(" L")} L${[...XS].reverse().map((x) => pt(x, 1.1)).join(" L")} Z`;
export default {
  name: "pen", label: "Pen", group: "Front desk", story: "Pen glides along, writes a squiggle", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <path data-part="ink" d="${INK_LINE}" fill="none" stroke="${C.base}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" opacity="0"/>
  <g data-part="pen"><g transform="rotate(45 24 24)">
    <rect x="22" y="1.5" width="4" height="5" rx="1.5" fill="${C.shade}"/>
    <path d="M20.8 37 H27.2 L25 44.5 H23 Z" fill="${C.metal}"/>
    <path d="M20.5 8 A3.5 3.5 0 0 1 27.5 8 V30 H20.5 Z" fill="${C.base}"/>
    <rect class="sh" x="25.3" y="7" width="2.2" height="23" fill="${C.shade}"/>
    <rect x="20.5" y="29" width="7" height="8.5" rx="1.2" fill="${C.shade}"/>
    <rect class="dt" x="20.5" y="31" width="7" height="1.6" fill="${C.light}" opacity=".6"/><rect class="dt" x="20.5" y="34" width="7" height="1.6" fill="${C.light}" opacity=".6"/>
    <rect class="hl" x="21.8" y="10" width="1.6" height="16" rx=".8" fill="#fff" opacity=".4"/>
    <circle class="dt" cx="24" cy="44.3" r="1" fill="${C.nib}"/>
    <rect x="27" y="7" width="3" height="13" rx="1.5" fill="${C.metal}"/></g></g>
</svg>`,
  glyph: `
  <path data-part="ink" d="${INK_BAND}" opacity="0"/>
  <g data-part="pen"><g transform="rotate(45 24 24)">
    <rect x="22" y="1.5" width="4" height="5" rx="1.5"/>
    <path d="M20.8 37 H27.2 L25 44.5 H23 Z"/>
    <path d="M20.5 8 A3.5 3.5 0 0 1 27.5 8 V37.5 H20.5 Z"/>
    <rect class="ko" x="20.5" y="28.4" width="7" height="1.6"/>
    <rect class="gap" x="27" y="7" width="3" height="13" rx="1.5"/><rect x="27" y="7" width="3" height="13" rx="1.5"/></g></g>`,
  line: `
  <path data-part="ink" d="${INK_LINE}" opacity="0"/>
  <g data-part="pen"><g transform="rotate(45 24 24)">
    <rect class="s" x="22" y="1.5" width="4" height="5" rx="1.5"/>
    <path class="s" d="M20.8 37 H27.2 L25 44.5 H23 Z"/>
    <path class="s" d="M20.5 8 A3.5 3.5 0 0 1 27.5 8 V37.5 H20.5 Z"/><path class="dt" d="M21 29.2 H27"/>
    <rect class="s" x="27" y="7" width="3" height="13" rx="1.5"/></g></g>`,
  parts: { ink: null, pen: null },
  motion: [
    { verb: "slide", part: "pen", by: [10, 0], hold: 380, material: "zip" },
    { verb: "light", glow: "ink", delay: 60, hold: 700, tone: "none" },
  ],
};
