const C = { base: "#FFC234", shade: "#D99A10", light: "#FFF0C8" };
const PINK = { base: "#FF8FA8", shade: "#E0647F" }, METAL = { base: "#C9D2DE", shade: "#98A3B3" }, WOOD = "#F7D9AE";
// A wood pencil drawn upright, then tilted 45deg so the tip points down-left.
// The outer group is the moving part, so it writes along the page, not along the pencil.
const ERASER = "M18 11 V6.5 A4 4 0 0 1 22 2.5 H26 A4 4 0 0 1 30 6.5 V11 Z";
const FERRULE = "M17.5 11 H30.5 V16 H17.5 Z";
const BODY = "M18 16 H30 V33 H18 Z";
const CONE = "M18 33 H30 L26.9 39 H21.1 Z";
const TIP = "M21.1 39 H26.9 L25 43.8 Q24 45.8 23 43.8 Z";
const TILT = `transform="rotate(45 24 24)"`;
// The written squiggle, under the tip's path (the tip rests at about x 9.5, y 38.5 and slides 10 to the right).
const W = (x) => 40.6 + 1.9 * Math.sin(((x - 9.5) / 6) * 2 * Math.PI);
const XS = Array.from({ length: 25 }, (_, i) => 9.5 + i * 0.5);
const pt = (x, dy = 0) => `${x} ${(W(x) + dy).toFixed(2)}`;
const MARK_LINE = `M${XS.map((x) => pt(x)).join(" L")}`;
const MARK_BAND = `M${XS.map((x) => pt(x, -1.1)).join(" L")} L${[...XS].reverse().map((x) => pt(x, 1.1)).join(" L")} Z`;
export default {
  name: "pencil-edit", label: "Edit", group: "Editing & text", story: "Pencil scribbles a wavy line", color: C.base, accent: PINK.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <path data-part="mark" d="${MARK_LINE}" fill="none" stroke="#5A6378" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" opacity="0"/>
  <g data-part="pencil"><g ${TILT}>
    <path d="${ERASER}" fill="${PINK.base}"/><rect class="sh" x="27.5" y="4" width="2.5" height="7" fill="${PINK.shade}"/>
    <path d="${BODY}" fill="${C.base}"/><rect class="sh" x="26.8" y="16" width="3.2" height="17" fill="${C.shade}"/>
    <rect class="dt" x="21.8" y="16" width="1.6" height="17" fill="${C.light}" opacity=".7"/>
    <path d="${CONE}" fill="${WOOD}"/>
    <path d="${TIP}" fill="${C.shade}"/>
    <path d="${FERRULE}" fill="${METAL.base}"/><rect class="dt" x="17.5" y="13" width="13" height="1.4" fill="${METAL.shade}"/>
    <rect class="hl" x="19.4" y="18" width="1.6" height="12" rx=".8" fill="#fff" opacity=".45"/></g></g>
</svg>`,
  glyph: `
  <path data-part="mark" d="${MARK_BAND}" opacity="0"/>
  <g data-part="pencil"><g ${TILT}>
    <path d="${ERASER}"/><path d="${BODY}"/>
    <path d="${CONE}"/><path d="${TIP}"/><path class="ko" d="M20.4 34.6 H27.6 L26 37.8 H22 Z"/>
    <path class="gap" d="${FERRULE}"/><path d="${FERRULE}"/></g></g>`,
  // Fun is drawn from this layer: big flat bands (eraser, metal, body, wood, tip), no stripes, so it stays yellow.
  line: `
  <path data-part="mark" d="${MARK_LINE}" opacity="0"/>
  <g data-part="pencil"><g ${TILT}>
    <path class="s ac" d="${ERASER}"/><path class="s" d="${BODY}"/>
    <path class="s lt" d="${CONE}"/><path class="s" d="${TIP}"/>
    <path class="s lt" d="${FERRULE}"/></g></g>`,
  parts: { mark: null, pencil: null },
  motion: [
    { verb: "slide", sfx: "rasp", part: "pencil", by: [10, 0], hold: 380, material: "none" },
    { verb: "light", glow: "mark", delay: 80, hold: 700, tone: "none" },
  ],
  pen: { 2: [15.8, 6.2], 5: "M18.8 13.5 L29.2 13.5" },
};
