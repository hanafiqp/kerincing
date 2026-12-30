import { solid, gloss } from "./kit.js";
const C = { base: "#A66CFF", shade: "#7E45E0", light: "#EEF6FF", prize: "#FF6FA8", prizeShade: "#E04A88", metal: "#8A93A6" };
const disc = (cx, cy, r) => `M${cx - r} ${cy} A${r} ${r} 0 1 0 ${cx + r} ${cy} A${r} ${r} 0 1 0 ${cx - r} ${cy} Z`;
const rr = (x, y, w, h, r) => `M${x + r} ${y} H${x + w - r} A${r} ${r} 0 0 1 ${x + w} ${y + r} V${y + h - r} A${r} ${r} 0 0 1 ${x + w - r} ${y + h} H${x + r} A${r} ${r} 0 0 1 ${x} ${y + h - r} V${y + r} A${r} ${r} 0 0 1 ${x + r} ${y} Z`;
// An arcade claw machine: a cabinet with a glass case, the claw hanging from the top over a prize ball.
// The claw's rod runs up behind the header, so it never shows a gap when the claw drops.
const BODY = rr(9, 4, 30, 40, 3);
const HEADER = "M12 4 H36 A3 3 0 0 1 39 7 V12 H9 V7 A3 3 0 0 1 12 4 Z";
const GLASS = "M12.5 12 H35.5 V33 A1.5 1.5 0 0 1 34 34.5 H14 A1.5 1.5 0 0 1 12.5 33 Z";
const HEAD = "M20.5 14 H27.5 A1.5 1.5 0 0 1 29 15.5 V17.2 H19 V15.5 A1.5 1.5 0 0 1 20.5 14 Z";
const PRONGS = "M20 17.2 Q15.6 20.2 18.2 23.4 M28 17.2 Q32.4 20.2 29.8 23.4";
const PRIZE = disc(24, 29.6, 3.8);
export default {
  name: "claw-machine", label: "Claw machine", group: "Games & toys", story: "Claw drops, grabs the ball, it slips", color: C.base, accent: C.prize,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(BODY, C, 1.6)}
  <path d="${GLASS}" fill="${C.light}"/>
  <g data-part="prize"><path d="${PRIZE}" fill="${C.prize}"/><circle class="hl" cx="22.6" cy="28" r="1" fill="#fff" opacity=".6"/></g>
  <g data-part="claw"><rect x="23.1" y="5" width="1.8" height="11" fill="${C.metal}"/><path d="${HEAD}" fill="${C.shade}"/>
    <path d="${PRONGS}" fill="none" stroke="${C.metal}" stroke-width="1.8" stroke-linecap="round"/></g>
  <path d="${HEADER}" fill="${C.base}"/><rect class="dt" x="14" y="7" width="20" height="2.6" rx="1.3" fill="${C.light}" opacity=".6"/>
  <rect x="13" y="37" width="10" height="4" rx="1.5" fill="${C.shade}"/>
  <circle class="dt" cx="31" cy="39" r="2" fill="${C.prize}"/>${gloss(29, 15, 4)}
</svg>`,
  glyph: `
  <path d="${BODY}"/><path class="ko" d="${GLASS}"/>
  <g data-part="prize"><path d="${PRIZE}"/></g>
  <g data-part="claw"><rect x="23.1" y="5" width="1.8" height="11"/><path d="${HEAD}"/>
    <path d="M19 16.6 L21 17.6 Q17.4 20.2 19.2 23 L17.4 24.2 Q14 20.2 19 16.6 Z M29 16.6 L27 17.6 Q30.6 20.2 28.8 23 L30.6 24.2 Q34 20.2 29 16.6 Z"/></g>
  <rect class="ko" x="13" y="37" width="10" height="4" rx="1.5"/>`,
  line: `
  <path class="s" d="${BODY}"/><path class="s lt" d="${GLASS}"/>
  <g data-part="prize"><path class="s ac" d="${PRIZE}"/></g>
  <g data-part="claw"><path d="M24 5 V15.5"/><path class="s" d="${HEAD}"/><path d="${PRONGS}"/></g>
  <path class="s" d="${HEADER}"/>
  <rect class="s lt" x="13" y="37" width="10" height="4" rx="1.5"/><circle class="dot dt" cx="31" cy="39" r="1.6"/>`,
  parts: { prize: null, claw: null },
  // The claw drops around the ball (arcade jingle), lifts it as it rises, and the ball slips and bounces back down.
  motion: [
    { verb: "slide", part: "claw", by: [0, 5.5], material: "none", hold: 300, sfx: "music" },
    { verb: "slide", part: "prize", by: [0, -5.5], material: "none", hold: 220, delay: 600, sfx: "squeak" },
  ],
  pen: { 0: [39.2, 7.4], 4: "M20.3 15.6 L27.7 15.6", 7: "M14.3 39 L21.7 39" },
};
