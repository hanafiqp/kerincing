const C = { base: "#10B981", shade: "#0A8A60", light: "#D1F7E8" };
const MID = { base: "#7FE0B8", shade: "#4FBF92" };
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
// Three flat sheets seen from above at an angle, stacked.
const sheet = (cy) => round([[24, cy - 10], [43, cy], [24, cy + 10], [5, cy]], 3);
const TOP = sheet(14), MIDDLE = sheet(24), BOTTOM = sheet(34);
export default {
  name: "layers", label: "Layers", group: "Editing & text", story: "Layers lift apart and stack back", color: C.base, accent: MID.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <path class="sh" d="${BOTTOM}" fill="#D9D2BF" transform="translate(0 1.6)"/><path d="${BOTTOM}" fill="#FFF8E8"/>
  <g data-part="middle"><path class="sh" d="${MIDDLE}" fill="${MID.shade}" transform="translate(0 1.6)"/><path d="${MIDDLE}" fill="${MID.base}"/></g>
  <g data-part="top"><path class="sh" d="${TOP}" fill="${C.shade}" transform="translate(0 1.6)"/><path d="${TOP}" fill="${C.base}"/>
    <path class="hl" d="M14 13 L22 9" stroke="#fff" stroke-opacity=".45" stroke-width="1.8" stroke-linecap="round" fill="none"/></g>
</svg>`,
  glyph: `
  <path d="${BOTTOM}"/>
  <g data-part="middle"><path class="gap" d="${MIDDLE}"/><path d="${MIDDLE}"/></g>
  <g data-part="top"><path class="gap" d="${TOP}"/><path d="${TOP}"/></g>`,
  line: `
  <path class="s lt" d="${BOTTOM}"/>
  <g data-part="middle"><path class="s ac" d="${MIDDLE}"/></g>
  <g data-part="top"><path class="s" d="${TOP}"/></g>`,
  parts: { middle: null, top: null },
  motion: [
    { verb: "slide", sfx: "swoosh", part: "top", by: [0, -5], hold: 260, material: "none" },
    { verb: "slide", part: "middle", by: [0, -2.5], hold: 260, material: "none", delay: 40 },
  ],
  pen: { 1: [40.4, 6.2], 2: [12.2, 6.2] },
};
