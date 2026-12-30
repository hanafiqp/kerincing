const C = { base: "#6C63FF", shade: "#4B41D9", light: "#E2E0FF" };
const BACK = { base: "#B4AEFF", shade: "#8C84E8" };
const f = (n) => +n.toFixed(2);
// Polygon with every corner rounded (quadratic curve through the corner).
const round = (pts, r) => pts.map((p, i) => {
  const a = pts[(i + pts.length - 1) % pts.length], b = pts[(i + 1) % pts.length];
  const la = Math.hypot(a[0] - p[0], a[1] - p[1]), lb = Math.hypot(b[0] - p[0], b[1] - p[1]);
  const k = Math.min(r, la / 2, lb / 2);
  const p1 = [p[0] + ((a[0] - p[0]) * k) / la, p[1] + ((a[1] - p[1]) * k) / la];
  const p2 = [p[0] + ((b[0] - p[0]) * k) / lb, p[1] + ((b[1] - p[1]) * k) / lb];
  return `${i ? "L" : "M"}${f(p1[0])} ${f(p1[1])} Q${f(p[0])} ${f(p[1])} ${f(p2[0])} ${f(p2[1])}`;
}).join(" ") + " Z";
// The two L-shaped crop handles of a cutting frame, crossing at two corners.
const LOW = round([[11, 4], [18, 4], [18, 30], [44, 30], [44, 37], [11, 37]], 2.6);
const HIGH = round([[4, 11], [37, 11], [37, 44], [30, 44], [30, 18], [4, 18]], 2.6);
export default {
  name: "crop", label: "Crop", group: "Editing & text", story: "Crop handles squeeze in, spring back", color: C.base, accent: BACK.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="low"><path class="sh" d="${LOW}" fill="${BACK.shade}" transform="translate(0 1.6)"/><path d="${LOW}" fill="${BACK.base}"/></g>
  <g data-part="high"><path class="sh" d="${HIGH}" fill="${C.shade}" transform="translate(0 1.6)"/><path d="${HIGH}" fill="${C.base}"/>
    <rect class="hl" x="7" y="13" width="8" height="1.6" rx=".8" fill="#fff" opacity=".4"/></g>
</svg>`,
  glyph: `
  <g data-part="low"><path d="${LOW}"/></g>
  <g data-part="high"><path class="gap" d="${HIGH}"/><path d="${HIGH}"/></g>`,
  line: `
  <g data-part="low"><path class="s ac" d="${LOW}"/></g>
  <g data-part="high"><path class="s" d="${HIGH}"/></g>`,
  parts: { low: null, high: null },
  motion: [
    { verb: "slide", sfx: "shutter", part: "high", by: [-2, 2], hold: 260, material: "none" },
    { verb: "slide", part: "low", by: [2, -2], hold: 260, material: "none" },
  ],
  pen: { 0: "M42.7 33.5 L14.5 33.5 L14.5 5.3", 1: "M5.3 14.5 L33.5 14.5 L33.5 42.7" },
};
