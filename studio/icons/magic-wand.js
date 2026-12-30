const C = { base: "#8A5CFF", shade: "#6237D6", light: "#E6DCFF" };
const GOLD = { base: "#FFC93C", shade: "#E0A10C" };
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
const starPts = (cx, cy, ro, ri, rot = -90) => Array.from({ length: 10 }, (_, i) => {
  const a = ((rot + i * 36) * Math.PI) / 180, r = i % 2 ? ri : ro;
  return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
});
const bar = (x1, y1, x2, y2, r) => {
  const l = Math.hypot(x2 - x1, y2 - y1), nx = (-(y2 - y1) / l) * r, ny = ((x2 - x1) / l) * r;
  return `M${f(x1 + nx)} ${f(y1 + ny)} L${f(x2 + nx)} ${f(y2 + ny)} A${r} ${r} 0 0 0 ${f(x2 - nx)} ${f(y2 - ny)} L${f(x1 - nx)} ${f(y1 - ny)} A${r} ${r} 0 0 0 ${f(x1 + nx)} ${f(y1 + ny)} Z`;
};
// Four-point sparkle.
const spark = (x, y, r) => `M${x} ${y - r} Q${x + r * 0.22} ${y - r * 0.22} ${x + r} ${y} Q${x + r * 0.22} ${y + r * 0.22} ${x} ${y + r} Q${x - r * 0.22} ${y + r * 0.22} ${x - r} ${y} Q${x - r * 0.22} ${y - r * 0.22} ${x} ${y - r} Z`;
const STICK = bar(8.5, 40.5, 26, 23, 4);
const GRIP = bar(8.5, 40.5, 13, 36, 4);
const STAR = round(starPts(31.5, 16.5, 12.5, 6, -80), 2.2);
const SPARKS = spark(12, 13, 4.5) + " " + spark(41, 35, 4) + " " + spark(7, 26, 3);
export default {
  name: "magic-wand", label: "Magic wand", group: "Editing & text", story: "Wand waves, star twinkles, sparkles fly", color: C.base, accent: GOLD.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <path data-part="sparks" d="${SPARKS}" fill="${GOLD.base}" opacity="0"/>
  <g data-part="wand">
    <path class="sh" d="${STICK}" fill="${C.shade}" transform="translate(0 1.4)"/><path d="${STICK}" fill="${C.base}"/>
    <path d="${GRIP}" fill="${C.light}"/>
    <g data-part="star"><path class="sh" d="${STAR}" fill="${GOLD.shade}" transform="translate(0 1.6)"/><path d="${STAR}" fill="${GOLD.base}"/>
      <circle class="hl" cx="28" cy="13" r="1.6" fill="#fff" opacity=".55"/></g></g>
</svg>`,
  glyph: `
  <path data-part="sparks" d="${SPARKS}" opacity="0"/>
  <g data-part="wand"><path d="${STICK}"/><rect class="ko" x="9.5" y="35.4" width="7" height="1.6" transform="rotate(45 13 36.2)"/>
    <g data-part="star"><path class="gap" d="${STAR}"/><path d="${STAR}"/></g></g>`,
  line: `
  <path data-part="sparks" class="lit" d="${SPARKS}" opacity="0"/>
  <g data-part="wand"><path class="s" d="${STICK}"/><path class="s lt" d="${GRIP}"/>
    <g data-part="star"><path class="s ac" d="${STAR}"/></g></g>`,
  parts: { sparks: null, wand: null, star: "wand" },
  motion: [
    { verb: "ring", sfx: "sparkle", part: "wand", pivot: [8.5, 40.5], style: "swing", amp: 12, cycles: 2, tone: "none" },
    { verb: "pop", part: "star", scale: 1.25, delay: 160, tone: "none" },
    { verb: "light", glow: "sparks", delay: 200, hold: 450, tone: "none" },
  ],
  pen: { 1: [15.2, 6.2], 3: [6.8, 6.2] },
};
