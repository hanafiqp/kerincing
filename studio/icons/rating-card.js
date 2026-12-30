import { solid, gloss } from "./kit.js";
const C = { base: "#7C6CF6", shade: "#5646CC", light: "#E6E2FF", gold: "#FFC23D" };
// Guest feedback card: three stars fill in one by one, then the card pops.
const CARD = "M8 10 H40 A4 4 0 0 1 44 14 V34 A4 4 0 0 1 40 38 H8 A4 4 0 0 1 4 34 V14 A4 4 0 0 1 8 10 Z";
const star = (cx, cy, R = 4.6, r = 2.1) => {
  let d = "";
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5, k = i % 2 ? r : R;
    d += `${i ? "L" : "M"}${(cx + k * Math.cos(a)).toFixed(2)} ${(cy + k * Math.sin(a)).toFixed(2)} `;
  }
  return d + "Z";
};
const XS = [12.5, 24, 35.5];
const S = XS.map((x) => star(x, 22));
export default {
  name: "rating-card", label: "Rating card", group: "Concierge", story: "Three stars light up, card pops", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="card">${solid(CARD, C, 1.6)}
    ${S.map((d) => `<path d="${d}" fill="${C.light}"/>`).join("")}
    ${S.map((d, i) => `<path data-part="star${i + 1}" d="${d}" fill="${C.gold}" opacity="0"/>`).join("")}
    <rect x="12" y="30" width="24" height="3" rx="1.5" fill="${C.light}" opacity=".7"/>
    ${gloss(9, 12.5, 10)}</g>
</svg>`,
  glyph: `
  <g data-part="card"><path d="${CARD}"/>
    ${S.map((d) => `<path class="ko" d="${d}"/>`).join("")}
    ${S.map((d, i) => `<path data-part="star${i + 1}" class="lit" d="${d}" opacity="0"/>`).join("")}
    <rect class="ko dt" x="12" y="30" width="24" height="2.6" rx="1.3"/></g>`,
  line: `
  <g data-part="card"><path class="s" d="${CARD}"/>
    ${S.map((d) => `<path class="s lt" d="${d}"/>`).join("")}
    ${S.map((d, i) => `<path data-part="star${i + 1}" class="lit" d="${d}" opacity="0"/>`).join("")}
    <path d="M14 31.5 H34"/></g>`,
  parts: { card: null, star1: "card", star2: "card", star3: "card" },
  motion: [
    { verb: "light", sequence: ["star1", "star2", "star3"], fill: true, hold: 500, tone: "none" },
    { verb: "pop", sfx: "success", part: "card", scale: 1.08, delay: 820 },
  ],
  pen: { 0: [23, 7.4] },
};
