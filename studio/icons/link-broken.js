const C = { base: "#34C98A", shade: "#1F9A66", light: "#D3F5E5", snap: "#FF8A3D" };
const f = (n) => +n.toFixed(2);
// A round-ended bar from one point to another.
const bar = (x1, y1, x2, y2, r) => {
  const l = Math.hypot(x2 - x1, y2 - y1), nx = (-(y2 - y1) / l) * r, ny = ((x2 - x1) / l) * r;
  return `M${f(x1 + nx)} ${f(y1 + ny)} L${f(x2 + nx)} ${f(y2 + ny)} A${r} ${r} 0 0 0 ${f(x2 - nx)} ${f(y2 - ny)} L${f(x1 - nx)} ${f(y1 - ny)} A${r} ${r} 0 0 0 ${f(x1 + nx)} ${f(y1 + ny)} Z`;
};
// The chain from the Link icon, pulled apart: the two links no longer touch, snap marks fly off the gap.
const LINK1 = bar(12, 36, 17, 31, 7.5), HOLE1 = bar(13.4, 34.6, 15.6, 32.4, 2.5);
const LINK2 = bar(31, 17, 36, 12, 7.5), HOLE2 = bar(32.4, 15.6, 34.6, 13.4, 2.5);
const SNAP_A = [[20, 8.5, 21.6, 14], [8.5, 20, 14, 21.6]], SNAP_B = SNAP_A.map((p) => p.map((v) => 48 - v));
const rays = (s) => s.map((p) => `<path d="${bar(...p, 1.5)}"/>`).join(""), lines = (s) => `<path d="${s.map(([a, b, c, d]) => `M${a} ${b} L${c} ${d}`).join(" ")}"/>`;
export default {
  name: "link-broken", label: "Broken link", group: "Browser & web", story: "Links strain, snap apart, sparks fly", color: C.base,
  body: "metal", size: 0.6,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="snapA" fill="${C.snap}">${rays(SNAP_A)}</g><g data-part="snapB" fill="${C.snap}">${rays(SNAP_B)}</g>
  <g data-part="link1"><path class="sh" d="${LINK1}" fill="${C.shade}" transform="translate(0 1.6)"/><path d="${LINK1}" fill="${C.base}"/><path d="${HOLE1}" fill="${C.light}"/></g>
  <g data-part="link2"><path class="sh" d="${LINK2}" fill="${C.shade}" transform="translate(0 1.6)"/><path d="${LINK2}" fill="${C.base}"/><path d="${HOLE2}" fill="${C.light}"/></g>
</svg>`,
  glyph: `
  <g data-part="snapA">${rays(SNAP_A)}</g><g data-part="snapB">${rays(SNAP_B)}</g>
  <g data-part="link1"><path d="${LINK1}"/><path class="ko" d="${HOLE1}"/></g>
  <g data-part="link2"><path d="${LINK2}"/><path class="ko" d="${HOLE2}"/></g>`,
  line: `
  <g data-part="snapA">${lines(SNAP_A)}</g><g data-part="snapB">${lines(SNAP_B)}</g>
  <g data-part="link1"><path class="s" d="${LINK1}"/><path class="s lt" d="${HOLE1}"/></g>
  <g data-part="link2"><path class="s" d="${LINK2}"/><path class="s lt" d="${HOLE2}"/></g>`,
  parts: { snapA: null, snapB: null, link1: null, link2: null },
  glass: { front: ["link2"], back: ["link1", "snapA", "snapB"] },
  motion: [
    { verb: "slide", sfx: "none", part: "link1", by: [2.4, -2.4], hold: 0, material: "switch" },
    { verb: "slide", sfx: "crack", sfxAt: 90, part: "link2", by: [-2.4, 2.4], hold: 0, material: "switch" },
    { verb: "pop", part: "snapA", scale: 1.35, delay: 110, tone: "none" },
    { verb: "pop", part: "snapB", scale: 1.35, delay: 110, tone: "none" },
  ],
  pen: { 2: [15.8, 5.6], 4: [13.4, 5.6] },
};
