import { solid, gloss } from "./kit.js";
const C = { base: "#A66CFF", shade: "#7E45E0", light: "#EEF6FF", prize: "#FF6FA8", prizeShade: "#E04A88", metal: "#8A93A6" };
const disc = (cx, cy, r) => `M${cx - r} ${cy} A${r} ${r} 0 1 0 ${cx + r} ${cy} A${r} ${r} 0 1 0 ${cx - r} ${cy} Z`;
const rr = (x, y, w, h, r) => `M${x + r} ${y} H${x + w - r} A${r} ${r} 0 0 1 ${x + w} ${y + r} V${y + h - r} A${r} ${r} 0 0 1 ${x + w - r} ${y + h} H${x + r} A${r} ${r} 0 0 1 ${x} ${y + h - r} V${y + r} A${r} ${r} 0 0 1 ${x + r} ${y} Z`;
// An arcade claw machine: a cabinet with a glass case, the claw hanging from the top over a prize ball.
// The claw's rod runs up behind the header, so it never shows a gap when the claw drops.
const BODY = rr(9, 4, 30, 40, 3);
const HEADER = "M12 4 H36 A3 3 0 0 1 39 7 V13 H9 V7 A3 3 0 0 1 12 4 Z";
const GLASS = "M12.5 13 H35.5 V31 A1.5 1.5 0 0 1 34 32.5 H14 A1.5 1.5 0 0 1 12.5 31 Z";
const HEAD = "M21 15.5 H27 A1.5 1.5 0 0 1 28.5 17 V18.5 H19.5 V17 A1.5 1.5 0 0 1 21 15.5 Z";
const PRONGS = "M20.5 18.5 Q17.6 21.5 20 24.4 M27.5 18.5 Q30.4 21.5 28 24.4";
const PRIZE = disc(24, 28.8, 3.5);
const SIDE = disc(16, 29.6, 2.7);
export default {
  name: "claw-machine", label: "Claw machine", group: "Games & toys", story: "Claw drops, grabs the ball, it slips", color: C.base, accent: C.prize,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(BODY, C, 1.6)}
  <path d="${GLASS}" fill="${C.light}"/>
  <path d="${SIDE}" fill="${C.prizeShade}"/>
  <g data-part="prize"><path d="${PRIZE}" fill="${C.prize}"/><circle class="hl" cx="22.8" cy="27.6" r="1" fill="#fff" opacity=".6"/></g>
  <g data-part="claw"><rect x="23.1" y="5" width="1.8" height="11" fill="${C.metal}"/><path d="${HEAD}" fill="${C.shade}"/>
    <path d="${PRONGS}" fill="none" stroke="${C.metal}" stroke-width="1.8" stroke-linecap="round"/></g>
  <path d="${HEADER}" fill="${C.base}"/><rect class="dt" x="14" y="7" width="20" height="2.6" rx="1.3" fill="${C.light}" opacity=".6"/>
  <rect x="13" y="35.5" width="9" height="5" rx="1.5" fill="${C.shade}"/>
  <circle class="dt" cx="31" cy="38" r="2.2" fill="${C.prize}"/>${gloss(29, 15, 4)}
</svg>`,
  glyph: `
  <path d="${BODY}"/><path class="ko" d="${GLASS}"/><path d="${SIDE}"/>
  <g data-part="prize"><path d="${PRIZE}"/></g>
  <g data-part="claw"><rect x="23.1" y="5" width="1.8" height="11"/><path d="${HEAD}"/>
    <path d="M19.8 18.4 L21.2 18.6 Q18.8 21.5 20.8 24 L19.4 24.8 Q16.4 21.5 19.8 18.4 Z M28.2 18.4 L26.8 18.6 Q29.2 21.5 27.2 24 L28.6 24.8 Q31.6 21.5 28.2 18.4 Z"/></g>
  <rect class="ko" x="13" y="35.5" width="9" height="5" rx="1.5"/>`,
  line: `
  <path class="s" d="${BODY}"/><path class="s lt" d="${GLASS}"/>
  <path class="s ac" d="${SIDE}"/>
  <g data-part="prize"><path class="s ac" d="${PRIZE}"/></g>
  <g data-part="claw"><path d="M24 5 V15.5"/><path class="s" d="${HEAD}"/><path d="${PRONGS}"/></g>
  <path class="s" d="${HEADER}"/>
  <rect class="s lt" x="13" y="35.5" width="9" height="5" rx="1.5"/><circle class="dot" cx="31" cy="38" r="1.6"/>`,
  parts: { prize: null, claw: null },
  // The claw drops around the ball (arcade jingle), lifts it as it rises, and the ball slips and bounces back down.
  motion: [
    { verb: "slide", part: "claw", by: [0, 5.5], material: "none", hold: 300, sfx: "music" },
    { verb: "slide", part: "prize", by: [0, -5.5], material: "none", hold: 220, delay: 600, sfx: "squeak" },
  ],
};
