const C = { base: "#F25C54", shade: "#C93A33", light: "#FFDCD9" };
const PAINT = { base: "#FFC93C", shade: "#E0A10C" };
const METAL = { base: "#D3DBE6", shade: "#A3AFBF" };
// A flat paint brush drawn upright, tilted 45deg: handle up-right, bristles down-left.
const TILT = `transform="rotate(45 24 24)"`;
const HANDLE = "M20.5 5 A3.5 3.5 0 0 1 27.5 5 L29 24 H19 Z";
const FERRULE = "M17.5 23.5 H30.5 V32 H17.5 Z";
const BRISTLES = "M17.5 32 H30.5 V37.5 Q30.5 43.5 24 44.5 Q17.5 43.5 17.5 37.5 Z";
// The stroke the brush leaves along its swing (the tip rests near x 9.5, y 38.5).
const STROKE = "M3.8 30.6 Q6.2 41.4 17.2 44.6 Q19.4 45 19.6 42.8 Q19.6 41.2 17.8 40.6 Q10.4 37.8 8.8 29.8 Q8.4 27.8 6.4 27.8 Q3.6 28 3.8 30.6 Z";
export default {
  name: "paint-brush", label: "Paint brush", group: "Editing & text", story: "Brush swishes, leaves a paint stroke", color: C.base, accent: PAINT.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <path data-part="stroke" d="${STROKE}" fill="${PAINT.base}" opacity="0"/>
  <g data-part="brush"><g ${TILT}>
    <path d="${HANDLE}" fill="${C.base}"/><path class="sh" d="M26 6 L27.5 5 L29 24 H26 Z" fill="${C.shade}"/>
    <rect class="hl" x="21.6" y="7" width="1.6" height="13" rx=".8" fill="#fff" opacity=".45"/>
    <path d="${BRISTLES}" fill="${PAINT.base}"/><path class="sh" d="M27 32 H30.5 V37.5 Q30.5 42.5 26 44 Z" fill="${PAINT.shade}"/>
    <path d="${FERRULE}" fill="${METAL.base}"/><rect class="dt" x="17.5" y="26.5" width="13" height="1.4" fill="${METAL.shade}"/></g></g>
</svg>`,
  glyph: `
  <path data-part="stroke" d="${STROKE}" opacity="0"/>
  <g data-part="brush"><g ${TILT}>
    <path d="${HANDLE}"/><path d="${BRISTLES}"/>
    <path class="gap" d="${FERRULE}"/><path d="${FERRULE}"/></g></g>`,
  line: `
  <path data-part="stroke" class="s ac" d="${STROKE}" opacity="0"/>
  <g data-part="brush"><g ${TILT}>
    <path class="s" d="${HANDLE}"/><path class="s ac" d="${BRISTLES}"/>
    <path class="s lt" d="${FERRULE}"/></g></g>`,
  parts: { stroke: null, brush: null },
  motion: [
    // Held at the handle end, the brush sweeps its bristles back and forth across the page.
    { verb: "ring", sfx: "swoosh", part: "brush", pivot: [39.5, 8.5], style: "swing", amp: 12, cycles: 2, tone: "none" },
    { verb: "light", glow: "stroke", delay: 150, hold: 600, tone: "none" },
  ],
  pen: { 0: "M5.93 29.17 L7.13 32.64 Q7.81 34.62 8.99 36.34 Q10.17 38.06 11.78 39.39 L11.84 39.43 Q13.51 40.8 15.48 41.68 L18.3 42.95", 1: "M23.98 2.8 L23.97 22.7", 2: [20.6, 5.6] },
};
