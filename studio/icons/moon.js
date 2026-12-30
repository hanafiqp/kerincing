import { solid } from "./kit.js";
const C = { base: "#FFC21A", shade: "#D99A00", light: "#FFF0B8" };
const f = (v) => +v.toFixed(2);
// Crescent: the disc O (radius R) with the disc I (radius r) bitten out; both horns rounded with radius q.
const crescent = ([ox, oy], R, [ix, iy], r, q) => {
  const meet = ([x1, y1], r1, [x2, y2], r2) => {
    const dx = x2 - x1, dy = y2 - y1, d = Math.hypot(dx, dy), a = (d * d + r1 * r1 - r2 * r2) / (2 * d), h = Math.sqrt(r1 * r1 - a * a);
    const px = x1 + (a * dx) / d, py = y1 + (a * dy) / d;
    return [[px + (h * dy) / d, py - (h * dx) / d], [px - (h * dy) / d, py + (h * dx) / d]];
  };
  // Centres of the small horn circles: inside O, touching I from outside.
  const [t1, t2] = meet([ox, oy], R - q, [ix, iy], r + q);
  const on = ([cx, cy], rad, [tx, ty]) => { const d = Math.hypot(tx - cx, ty - cy); return [cx + ((tx - cx) * rad) / d, cy + ((ty - cy) * rad) / d]; };
  const p = ([x, y]) => `${f(x)} ${f(y)}`;
  const [aO, aI, bO, bI] = [on([ox, oy], R, t1), on([ix, iy], r, t1), on([ox, oy], R, t2), on([ix, iy], r, t2)];
  // Round the far side of O from horn A to horn B, then back along the bite.
  return `M${p(aO)} A${R} ${R} 0 1 0 ${p(bO)} A${q} ${q} 0 0 0 ${p(bI)} A${r} ${r} 0 0 1 ${p(aI)} A${q} ${q} 0 0 0 ${p(aO)} Z`;
};
const MOON = crescent([21, 25], 16, [29, 19], 13, 1.8);
// A five-point star with soft corners (the round join does the softening).
const star = (cx, cy, ro, k = 0.55) => `M${Array.from({ length: 10 }, (_, i) => {
  const a = ((-90 + i * 36) * Math.PI) / 180, rr = i % 2 ? ro * k : ro;
  return `${f(cx + rr * Math.cos(a))} ${f(cy + rr * Math.sin(a))}`;
}).join(" L")} Z`;
const STARS = [[37.5, 10.5, 6], [31, 23, 4.6]];
const S = STARS.map(([x, y, r]) => star(x, y, r)).join(" ");
const T = ["twinkleA", "twinkleB"];
export default {
  name: "moon", label: "Moon", group: "Weather & nature", story: "Moon rocks, stars twinkle", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <path d="${S}" fill="${C.base}" stroke="${C.base}" stroke-width="1.6" stroke-linejoin="round"/>
  ${STARS.map(([x, y, r], i) => `<path data-part="${T[i]}" d="${star(x, y, r * 0.55)}" fill="#fff" stroke="#fff" stroke-width="1" stroke-linejoin="round" opacity="0"/>`).join("")}
  <g data-part="moon">${solid(MOON, C, 1.5)}
    <path class="hl" d="M9.5 30 A13 13 0 0 0 16 37" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="2" stroke-linecap="round"/>
    <circle class="dt" cx="12.5" cy="22" r="2" fill="${C.shade}" opacity=".35"/><circle class="dt" cx="17" cy="33.5" r="1.4" fill="${C.shade}" opacity=".35"/></g>
</svg>`,
  glyph: `
  <path d="${S}"/>
  ${STARS.map(([x, y, r], i) => `<path data-part="${T[i]}" class="lit" d="${star(x, y, r * 0.5)}" opacity="0"/>`).join("")}
  <g data-part="moon"><path d="${MOON}"/><circle class="ko dt" cx="12.5" cy="22" r="1.8"/></g>`,
  line: `
  <path class="s" d="${S}"/>
  ${STARS.map(([x, y, r], i) => `<path data-part="${T[i]}" class="lit" d="${star(x, y, r * 0.45)}" opacity="0"/>`).join("")}
  <g data-part="moon"><path class="s" d="${MOON}"/><circle class="dt" cx="12.5" cy="22" r="1.8"/></g>`,
  parts: { twinkleA: null, twinkleB: null, moon: null },
  motion: [
    { verb: "ring", part: "moon", pivot: [21, 25], amp: 10, cycles: 2, tone: "none" },
    { verb: "light", glow: T, blink: 2, hold: 300, tone: "ping", delay: 150 },
  ],
  pen: { 3: [85.4, 6.9] },
};
