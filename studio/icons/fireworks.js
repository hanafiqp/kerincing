const C = { base: "#FF4FA0", shade: "#D12F7C", light: "#FFD3E8", gold: "#FFC94D", blue: "#4FA3FF" };
const f = (v) => +v.toFixed(2);
const at = (cx, cy, r, deg) => [f(cx + r * Math.cos((deg * Math.PI) / 180)), f(cy + r * Math.sin((deg * Math.PI) / 180))];
// A filled bar with round ends (the glyph layer has no strokes).
const bar = (x1, y1, x2, y2, w = 2.6) => { const L = Math.hypot(x2 - x1, y2 - y1), r = w / 2, nx = (-(y2 - y1) / L) * r, ny = ((x2 - x1) / L) * r;
  return `<path d="M${f(x1 + nx)} ${f(y1 + ny)} L${f(x2 + nx)} ${f(y2 + ny)} A${r} ${r} 0 0 0 ${f(x2 - nx)} ${f(y2 - ny)} L${f(x1 - nx)} ${f(y1 - ny)} A${r} ${r} 0 0 0 ${f(x1 + nx)} ${f(y1 + ny)} Z"/>`; };
// The main firework: eight streaks out from the middle, a ball of light flying on past each one.
const BX = 20, BY = 20;
const ANGLES = Array.from({ length: 8 }, (_, i) => 22.5 + i * 45);
const SPOKES = ANGLES.map((a) => [...at(BX, BY, 4, a), ...at(BX, BY, 8, a)]);
const BALLS = ANGLES.map((a) => at(BX, BY, 13.4, a));
// Two small bursts drawn as rings of dots.
const ring = (cx, cy, n, a0, r) => Array.from({ length: n }, (_, i) => at(cx, cy, r, a0 + (i * 360) / n));
const SMALL = ring(35.5, 35.5, 6, -60, 6.8); // second firework, up at rest
const POP = ring(38.3, 9, 3, 90, 4.5);       // pops in last: three big sparks
// Twinkles between the balls; they spread out as the core flashes.
const TWINKLE = ring(BX, BY, 4, 0, 14);
// A star outline: n points of radius R, inner corners at radius r, first point at angle a0.
const star = (cx, cy, R, r, n, a0) => "M" + Array.from({ length: 2 * n }, (_, i) => at(cx, cy, i % 2 ? r : R, a0 + (i * 180) / n).join(" ")).join(" L") + " Z";
const dots = (list, r, attrs = "") => list.map(([x, y]) => `<circle${attrs} cx="${x}" cy="${y}" r="${r}"/>`).join("");
const lines = (list) => list.map(([a, b, c, d]) => `M${a} ${b} L${c} ${d}`).join(" ");
export default {
  name: "fireworks", label: "Fireworks", group: "Celebration", story: "Boom! Bursts flash and sparkle", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="burst">
    <path d="${lines(SPOKES)}" fill="none" stroke="${C.base}" stroke-width="2.6" stroke-linecap="round"/>
    ${dots(BALLS, 2.5, ` fill="${C.base}"`)}
    <circle cx="${BX}" cy="${BY}" r="2" fill="${C.gold}"/>
    <g data-part="core" opacity="0"><circle cx="${BX}" cy="${BY}" r="3.2" fill="#FFF3B0"/></g>
    ${BALLS.map(([x, y]) => `<circle class="hl" cx="${f(x - 0.7)}" cy="${f(y - 0.7)}" r=".7" fill="#fff" opacity=".55"/>`).join("")}</g>
  <g data-part="twinkle" opacity="0">${dots(TWINKLE, 1.3, ` fill="${C.gold}"`)}</g>
  <g class="dt">${dots(SMALL, 1.7, ` fill="${C.blue}"`)}<circle cx="35.5" cy="35.5" r="1.7" fill="${C.gold}"/></g>
  <g data-part="pop" opacity="0">${dots(POP, 2, ` fill="${C.gold}"`)}</g>
</svg>`,
  glyph: `
  <g data-part="burst">${SPOKES.map((s) => bar(...s)).join("")}${dots(BALLS, 2.5)}<circle cx="${BX}" cy="${BY}" r="2"/>
    <g data-part="core" opacity="0"><circle class="lit" cx="${BX}" cy="${BY}" r="1.2"/></g></g>
  <g data-part="twinkle" opacity="0">${dots(TWINKLE, 1.3)}</g>
  <g class="dt">${dots(SMALL, 1.7)}<circle cx="35.5" cy="35.5" r="1.7"/></g>
  <g data-part="pop" opacity="0">${dots(POP, 2)}</g>`,
  // Fun is drawn from this layer: eight thin streaks and balls came out as a navy tangle, so the burst is one
  // chunky star with a cream heart, and the second firework a small star.
  line: `
  <g data-part="burst"><path class="s" d="${star(BX, BY, 15, 8.5, 8, 22.5)}"/><circle class="s lt" cx="${BX}" cy="${BY}" r="3.6"/>
    <g data-part="core" opacity="0"><circle class="lit" cx="${BX}" cy="${BY}" r="2.6"/></g></g>
  <g data-part="twinkle" opacity="0">${dots(TWINKLE, 1, ' class="dot"')}</g>
  <path class="s" d="${star(36, 36, 7.5, 4.2, 6, -90)}"/>
  <g data-part="pop" opacity="0">${dots(POP, 2, ' class="s"')}</g>`,
  parts: { burst: null, core: "burst", twinkle: null, pop: null },
  motion: [
    { verb: "pop", sfx: "thunder", part: "burst", scale: 1.12, tone: "beat" },
    { verb: "light", glow: "core", rays: "twinkle", flicker: true, hold: 600, tone: "ping" },
    { verb: "light", sequence: ["pop"], hold: 500, tone: "none", delay: 260 },
  ],
  pen: {},
};
