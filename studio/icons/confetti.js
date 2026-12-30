import { solid } from "./kit.js";
const C = { base: "#D35CFF", shade: "#A234D6", light: "#F3DDFF", gold: "#FFC94D", goldShade: "#D99A1A", s1: "#FF4F8B", s2: "#3FA9F5", s3: "#2DB572" };
// A confetti ball (kusudama): it hangs from a cord, splits into two halves on a top hinge,
// and lets the streamers drop out.
const LEFT = "M24 10 A13 13 0 0 0 24 36 Z";
const RIGHT = "M24 10 A13 13 0 0 1 24 36 Z";
// Confetti printed on the paper: two bits on the left half, one on the right.
const DOTS = [[17.5, 19, 30], [30.5, 24.5, -35], [17.5, 30, 20]];
const CAP = `x="20.5" y="7.5" width="7" height="4.5" rx="2"`;
// Streamers: hidden inside the closed ball, they drop out when it opens.
const ST = [
  [[18, 15], [16, 18.5], [20, 21], [18, 24.5], [16, 28], [20, 31], [16.5, 33.5]],
  [[24, 14], [22, 17.5], [26, 21], [24, 24.5], [22, 28.5], [26, 32], [24, 35]],
  [[30, 15], [32, 18.5], [28, 21], [30, 24.5], [32, 28], [28, 31], [31.5, 33.5]],
];
const chunks = (s) => { const out = []; for (let i = 1; i + 2 < s.length; i += 3) out.push([s[i - 1], s[i], s[i + 1], s[i + 2]]); return out; };
const curve = (s) => `M${s[0].join(" ")} ` + chunks(s).map(([, a, b, c]) => `C${a.join(" ")} ${b.join(" ")} ${c.join(" ")}`).join(" ");
// The same curve as a filled band (the glyph layer has no strokes).
const band = (s, w = 2.4) => {
  const pts = [];
  for (const [p0, p1, p2, p3] of chunks(s)) for (let i = pts.length ? 1 : 0; i <= 12; i++) {
    const t = i / 12, u = 1 - t;
    pts.push([0, 1].map((k) => u * u * u * p0[k] + 3 * u * u * t * p1[k] + 3 * u * t * t * p2[k] + t * t * t * p3[k]));
  }
  const r = w / 2, f = (v) => +v.toFixed(2), L = [], R = [];
  pts.forEach((p, i) => {
    const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy);
    L.push(`${f(p[0] - (dy / l) * r)} ${f(p[1] + (dx / l) * r)}`); R.push(`${f(p[0] + (dy / l) * r)} ${f(p[1] - (dx / l) * r)}`);
  });
  const e = pts[pts.length - 1];
  return `<path d="M${L.join(" L")} L${R.reverse().join(" L")} Z"/><circle cx="${f(pts[0][0])}" cy="${f(pts[0][1])}" r="${r}"/><circle cx="${f(e[0])}" cy="${f(e[1])}" r="${r}"/>`;
};
// Confetti bits that flutter out below the ball once it is open.
const BITS = [["r", 10.5, 37.5, 25], ["c", 9.5, 43], ["r", 37.5, 37.5, -30], ["c", 38.5, 43]];
const bit = ([k, x, y, a], extra = "") => k === "c"
  ? `<circle cx="${x}" cy="${y}" r="1.7"${extra}/>`
  : `<rect x="${x - 2}" y="${y - 1.3}" width="4" height="2.6" rx=".8" transform="rotate(${a} ${x} ${y})"${extra}/>`;
const BIT_COLORS = [C.gold, C.s1, C.s2, C.s3];
export default {
  name: "confetti", label: "Confetti ball", group: "Celebration", story: "Ball splits open, streamers tumble out", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <path d="M24 4 V8" fill="none" stroke="${C.shade}" stroke-width="2" stroke-linecap="round"/>
  <g data-part="bits" opacity="0">${BITS.map((b, i) => bit(b, ` fill="${BIT_COLORS[i]}"`)).join("")}</g>
  <g data-part="streamers">${ST.map((s, i) => `<path d="${curve(s)}" fill="none" stroke="${[C.s1, C.gold, C.s2][i]}" stroke-width="2.4" stroke-linecap="round"/>`).join("")}</g>
  <g data-part="halfL">${solid(LEFT, C, 1.4)}<rect x="${DOTS[0][0] - 2.2}" y="${DOTS[0][1] - 1.4}" width="4.4" height="2.8" rx=".9" transform="rotate(${DOTS[0][2]} ${DOTS[0][0]} ${DOTS[0][1]})" fill="${C.light}"/><rect x="${DOTS[2][0] - 2.2}" y="${DOTS[2][1] - 1.4}" width="4.4" height="2.8" rx=".9" transform="rotate(${DOTS[2][2]} ${DOTS[2][0]} ${DOTS[2][1]})" fill="${C.light}"/>
    <path class="hl" d="M14 19 A10.5 10.5 0 0 1 18 14" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="2.2" stroke-linecap="round"/></g>
  <g data-part="halfR">${solid(RIGHT, { base: "#CD66F5", shade: C.shade }, 1.4)}
    <rect x="${DOTS[1][0] - 2.2}" y="${DOTS[1][1] - 1.4}" width="4.4" height="2.8" rx=".9" transform="rotate(${DOTS[1][2]} ${DOTS[1][0]} ${DOTS[1][1]})" fill="${C.light}"/></g>
  <rect ${CAP} fill="${C.gold}"/><rect class="sh" x="20.5" y="11.5" width="7" height="1.5" rx=".75" fill="${C.goldShade}"/>
</svg>`,
  glyph: `
  <rect x="23" y="4" width="2" height="4.5" rx="1"/>
  <g data-part="bits" opacity="0">${BITS.map((b) => bit(b)).join("")}</g>
  <g data-part="streamers">${ST.map((s) => band(s)).join("")}</g>
  <g data-part="halfL"><path class="gap" d="${LEFT}"/><path d="${LEFT}"/><rect class="ko" x="${DOTS[0][0] - 2.2}" y="${DOTS[0][1] - 1.4}" width="4.4" height="2.8" rx=".9" transform="rotate(${DOTS[0][2]} ${DOTS[0][0]} ${DOTS[0][1]})"/><rect class="ko" x="${DOTS[2][0] - 2.2}" y="${DOTS[2][1] - 1.4}" width="4.4" height="2.8" rx=".9" transform="rotate(${DOTS[2][2]} ${DOTS[2][0]} ${DOTS[2][1]})"/></g>
  <g data-part="halfR"><path class="gap" d="${RIGHT}"/><path d="${RIGHT}"/><rect class="ko" x="${DOTS[1][0] - 2.2}" y="${DOTS[1][1] - 1.4}" width="4.4" height="2.8" rx=".9" transform="rotate(${DOTS[1][2]} ${DOTS[1][0]} ${DOTS[1][1]})"/></g>
  <rect class="gap" ${CAP}/><rect ${CAP}/>`,
  line: `
  <path d="M24 4 V7.5"/>
  <g data-part="bits" opacity="0">${BITS.map((b) => (b[0] === "c" ? `<circle class="dot" cx="${b[1]}" cy="${b[2]}" r="1.7"/>` : bit(b, ' class="s"'))).join("")}</g>
  <g data-part="streamers">${ST.map((s) => `<path d="${curve(s)}"/>`).join("")}</g>
  <g data-part="halfL"><path class="s" d="${LEFT}"/><rect class="s lt" x="${DOTS[0][0] - 2.2}" y="${DOTS[0][1] - 1.4}" width="4.4" height="2.8" rx=".9" transform="rotate(${DOTS[0][2]} ${DOTS[0][0]} ${DOTS[0][1]})"/><rect class="s lt" x="${DOTS[2][0] - 2.2}" y="${DOTS[2][1] - 1.4}" width="4.4" height="2.8" rx=".9" transform="rotate(${DOTS[2][2]} ${DOTS[2][0]} ${DOTS[2][1]})"/></g>
  <g data-part="halfR"><path class="s" d="${RIGHT}"/><rect class="s lt" x="${DOTS[1][0] - 2.2}" y="${DOTS[1][1] - 1.4}" width="4.4" height="2.8" rx=".9" transform="rotate(${DOTS[1][2]} ${DOTS[1][0]} ${DOTS[1][1]})"/></g>
  <rect class="s lt" ${CAP}/>`,
  parts: { bits: null, streamers: null, halfL: null, halfR: null },
  motion: [
    { verb: "open", part: "halfL", hinge: [24, 10], angle: 32, hold: 650, material: "paper", reveal: "streamers", revealBy: 8 },
    { verb: "open", part: "halfR", hinge: [24, 10], angle: -32, hold: 650, material: "paper" },
    { verb: "light", glow: "bits", hold: 450, tone: "ping", delay: 200 },
  ],
  pen: { 3: "M36.62 37.5 L38.38 37.5", 8: [9.2, 6.2], 9: "M16.54 19 L18.46 19", 10: "M16.54 30 L18.46 30", 11: [11, 6.2], 12: "M29.54 24.5 L31.46 24.5" },
};
