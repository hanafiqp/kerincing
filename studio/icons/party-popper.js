import { solid } from "./kit.js";
const C = { base: "#FF9233", shade: "#D96A12", light: "#FFE2C4", stripe: "#FFC94D", s1: "#3FA9F5", s2: "#FF4F8B", c1: "#7C5CFF", c2: "#2DB572", c3: "#FFC94D" };
// The cone points down-left; its round mouth faces up-right, where the streamers come out.
const CONE = "M15 22 L26 33 L9.1 41.4 A1.7 1.7 0 0 1 6.6 38.9 Z";
const RIM = `cx="20.5" cy="27.5" rx="7.8" ry="2.6" transform="rotate(45 20.5 27.5)"`;
// Curly streamers as chains of curves; the glyph layer gets the same curves as filled bands.
const S1 = [[22.5, 24.5], [23.5, 19], [29.5, 21], [28.5, 15.5], [27.8, 11.5], [31.5, 9], [33.5, 6.5]];
const S2 = [[25.5, 29.5], [30, 27.5], [32, 32.5], [36.5, 30], [39.5, 28.5], [39.5, 24.5], [42.5, 23]];
const chunks = (s) => { const out = []; for (let i = 1; i + 2 < s.length; i += 3) out.push([s[i - 1], s[i], s[i + 1], s[i + 2]]); return out; };
const curve = (s) => `M${s[0].join(" ")} ` + chunks(s).map(([, a, b, c]) => `C${a.join(" ")} ${b.join(" ")} ${c.join(" ")}`).join(" ");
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
// Confetti: one bunch fades in (glow), a second bunch bursts outward (rays).
const BITS_A = [["r", 36, 14, 0], ["c", 41, 9], ["r", 35, 39, 30]];
const BITS_B = [["c", 30, 6], ["r", 43, 16, -25], ["c", 41, 36], ["r", 21, 13, 20]];
const bit = ([k, x, y, a], paint = "", lineCls = "") => k === "c"
  ? `<circle${lineCls} cx="${x}" cy="${y}" r="1.7"${paint}/>`
  : `<rect${lineCls} x="${x - 2}" y="${y - 1.3}" width="4" height="2.6" rx=".8" transform="rotate(${a} ${x} ${y})"${paint}/>`;
const COLORS = [C.c1, C.c2, C.c3, C.s2];
export default {
  name: "party-popper", label: "Party popper", group: "Celebration", story: "String tug, pop! Confetti bursts out", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="confetti" opacity="0">${BITS_A.map((b, i) => bit(b, ` fill="${COLORS[i]}"`)).join("")}</g>
  <g data-part="burst" opacity="0">${BITS_B.map((b, i) => bit(b, ` fill="${COLORS[(i + 1) % 4]}"`)).join("")}</g>
  <g data-part="popper">
    <path d="${curve(S1)}" fill="none" stroke="${C.s1}" stroke-width="2.4" stroke-linecap="round"/>
    <path d="${curve(S2)}" fill="none" stroke="${C.s2}" stroke-width="2.4" stroke-linecap="round"/>
    ${solid(CONE, C, 1.4)}
    <path class="dt" d="M11.5 31 L18.5 38 M15 26 L23 34" fill="none" stroke="${C.stripe}" stroke-width="2.2" stroke-linecap="round"/>
    <ellipse ${RIM} fill="${C.light}"/>
    <ellipse class="dt" cx="20.5" cy="27.5" rx="4.5" ry="1.2" transform="rotate(45 20.5 27.5)" fill="${C.shade}" opacity=".35"/></g>
</svg>`,
  glyph: `
  <g data-part="confetti" opacity="0">${BITS_A.map((b) => bit(b)).join("")}</g>
  <g data-part="burst" opacity="0">${BITS_B.map((b) => bit(b)).join("")}</g>
  <g data-part="popper">${band(S1)}${band(S2)}
    <path class="gap" d="${CONE}"/><path d="${CONE}"/>
    <ellipse class="ko" cx="20.5" cy="27.5" rx="6" ry="1.4" transform="rotate(45 20.5 27.5)"/>
    <path class="ko dt" d="M12.2 31.7 L13.4 30.5 L19.2 36.3 L18 37.5 Z"/></g>`,
  line: `
  <g data-part="confetti" opacity="0">${BITS_A.map((b) => (b[0] === "c" ? `<circle class="dot" cx="${b[1]}" cy="${b[2]}" r="1.7"/>` : bit(b, "", ' class="s"'))).join("")}</g>
  <g data-part="burst" opacity="0">${BITS_B.map((b) => (b[0] === "c" ? `<circle class="dot" cx="${b[1]}" cy="${b[2]}" r="1.7"/>` : bit(b, "", ' class="s"'))).join("")}</g>
  <g data-part="popper"><path d="${curve(S1.slice(0, 4))}"/><path d="${curve(S2.slice(0, 4))}"/>
    <path class="s" d="${CONE}"/>
    <ellipse class="s lt" ${RIM}/></g>`,
  parts: { confetti: null, burst: null, popper: null },
  motion: [
    { verb: "press", part: "popper", depth: 1.8 },
    { verb: "light", glow: "confetti", rays: "burst", hold: 600, tone: "none", delay: 70 },
    { verb: "pop", part: "confetti", scale: 1.3, tone: "pop", delay: 70 },
  ],
  pen: { 0: "M35.12 14 L36.88 14", 2: "M34.12 39 L35.88 39", 4: "M42.12 16 L43.88 16", 9: "M22.5 24.5 L7.64 40.17 M25.07 33.36 L7.64 40.17 L14.62 22.93", 10: "M27 27.46 L14 27.46" },
};
