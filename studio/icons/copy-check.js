const C = { base: "#3D7BFF", shade: "#2457D1", light: "#DCE7FF" };
const BACK = { base: "#A9C8FF", shade: "#7FA6E8" };
const f = (n) => +n.toFixed(2);
// Polygon with every corner rounded (quadratic curve through the corner); a point's third number is its own radius.
const round = (pts, r) => pts.map((p, i) => {
  const a = pts[(i + pts.length - 1) % pts.length], b = pts[(i + 1) % pts.length];
  const la = Math.hypot(a[0] - p[0], a[1] - p[1]), lb = Math.hypot(b[0] - p[0], b[1] - p[1]);
  const k = Math.min(p[2] ?? r, la / 2, lb / 2);
  const p1 = [p[0] + ((a[0] - p[0]) * k) / la, p[1] + ((a[1] - p[1]) * k) / la];
  const p2 = [p[0] + ((b[0] - p[0]) * k) / lb, p[1] + ((b[1] - p[1]) * k) / lb];
  return `${i ? "L" : "M"}${f(p1[0])} ${f(p1[1])} Q${f(p[0])} ${f(p[1])} ${f(p2[0])} ${f(p2[1])}`;
}).join(" ") + " Z";
// Outline of a thick polyline (w wide), mitred at the bends, square at the ends.
const band = (pts, w) => {
  const h = w / 2, L = [], R = [];
  const nrm = (u, v) => { const dx = v[0] - u[0], dy = v[1] - u[1], l = Math.hypot(dx, dy); return [-dy / l, dx / l]; };
  pts.forEach((p, i) => {
    const a = pts[i - 1], b = pts[i + 1];
    let n = a ? nrm(a, p) : nrm(p, b), k = 1;
    if (a && b) {
      const n1 = nrm(a, p), n2 = nrm(p, b), m = [n1[0] + n2[0], n1[1] + n2[1]], l = Math.hypot(m[0], m[1]);
      n = [m[0] / l, m[1] / l];
      k = 1 / (n[0] * n1[0] + n[1] * n1[1]);
    }
    L.push([p[0] + n[0] * h * k, p[1] + n[1] * h * k]);
    R.push([p[0] - n[0] * h * k, p[1] - n[1] * h * k]);
  });
  return [...L, ...R.reverse()];
};
// The two pages of copy-pages: the original behind, the copy in front with a folded corner.
const ORIG = "M10 5 H28 A3 3 0 0 1 31 8 V32 A3 3 0 0 1 28 35 H10 A3 3 0 0 1 7 32 V8 A3 3 0 0 1 10 5 Z";
const COPY = "M20 13 H33 L41 21 V41 A3 3 0 0 1 38 44 H20 A3 3 0 0 1 17 41 V16 A3 3 0 0 1 20 13 Z";
const FOLD = "M33 13 V18 A3 3 0 0 0 36 21 H41 Z";
const MARK = round(band([[22.3, 32], [27, 36.7], [35.8, 27.9]], 5), 1.8);
export default {
  name: "copy-check", label: "Copied", group: "Cursors & actions", story: "Copy lands and gets its tick", color: C.base, accent: BACK.base, body: "paper", size: 0.6,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <path class="sh" d="${ORIG}" fill="${BACK.shade}" transform="translate(0 1.4)"/><path d="${ORIG}" fill="${BACK.base}"/>
  <g data-part="copy"><path class="sh" d="${COPY}" fill="${C.shade}" transform="translate(0 1.6)"/><path d="${COPY}" fill="${C.base}"/>
    <path d="${FOLD}" fill="${C.light}"/>
    <rect class="hl" x="20" y="16" width="8" height="1.6" rx=".8" fill="#fff" opacity=".4"/>
    <g data-part="check"><path d="${MARK}" fill="${C.light}"/></g></g>
</svg>`,
  glyph: `
  <path d="${ORIG}"/>
  <g data-part="copy"><path class="gap" d="${COPY}"/><path d="${COPY}"/><path class="ko" d="M33 13 V18 A3 3 0 0 0 36 21 H41 L33 13 Z"/>
    <g data-part="check"><path class="ko" d="${MARK}"/></g></g>`,
  line: `
  <path class="s ac" d="${ORIG}"/>
  <g data-part="copy"><path class="s" d="${COPY}"/><path class="s lt" d="${FOLD}"/>
    <g data-part="check"><path class="s lt" d="${MARK}"/></g></g>`,
  parts: { copy: null, check: "copy" },
  motion: [
    { verb: "slide", part: "copy", by: [-6, -6], hold: 60, material: "none", sfx: "rustle" },
    { verb: "pop", part: "check", scale: 1.2, tone: "none", sfx: "success", delay: 520 },
  ],
  pen: { 0: [9.2, 7.1], 1: [32, 7.1], 3: "M23.22 32.91 L27.03 36.67 L34.88 28.82" },
};
