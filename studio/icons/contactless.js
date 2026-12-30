import { solid, gloss } from "./kit.js";
const C = { base: "#6366F1", shade: "#4547C9", light: "#DCDDFF", chip: "#FFC94D", wave: "#C7C8F5", waveOn: "#22C55E" };
// A card taps, then three waves pulse out from its edge one after another.
const CARD = "M8.5 11 H20.5 A3.5 3.5 0 0 1 24 14.5 V35.5 A3.5 3.5 0 0 1 20.5 39 H8.5 A3.5 3.5 0 0 1 5 35.5 V14.5 A3.5 3.5 0 0 1 8.5 11 Z";
const CHIP = `x="9" y="16" width="7" height="5.5" rx="1.6"`;
const OX = 24, OY = 25, SPAN = 48;
const P = (r, a) => `${(OX + r * Math.cos((a * Math.PI) / 180)).toFixed(2)} ${(OY + r * Math.sin((a * Math.PI) / 180)).toFixed(2)}`;
const arc = (r) => `M${P(r, -SPAN)} A${r} ${r} 0 0 1 ${P(r, SPAN)}`;
// A filled band round the arc (glyph, and lit shapes in line, which are filled, not stroked).
const band = (r, w) => `M${P(r + w / 2, -SPAN)} A${r + w / 2} ${r + w / 2} 0 0 1 ${P(r + w / 2, SPAN)} A${w / 2} ${w / 2} 0 0 1 ${P(r - w / 2, SPAN)} A${r - w / 2} ${r - w / 2} 0 0 0 ${P(r - w / 2, -SPAN)} A${w / 2} ${w / 2} 0 0 1 ${P(r + w / 2, -SPAN)} Z`;
const WAVES = [["wave1", 8], ["wave2", 13], ["wave3", 18]];
export default {
  name: "contactless", label: "Contactless pay", group: "Payments", story: "Card taps, waves pulse out", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${WAVES.map(([n, r]) => `<path d="${arc(r)}" fill="none" stroke="${C.wave}" stroke-width="3" stroke-linecap="round"/>
  <path data-part="${n}" d="${arc(r)}" fill="none" stroke="${C.waveOn}" stroke-width="3" stroke-linecap="round" opacity="0"/>`).join("")}
  <g data-part="card">${solid(CARD, C, 1.5)}
    <rect ${CHIP} fill="${C.chip}"/>
    <rect class="dt" x="9" y="30" width="11" height="2" rx="1" fill="${C.light}"/>
    ${gloss(8, 12.6, 5)}</g>
</svg>`,
  glyph: `
  ${WAVES.map(([n, r]) => `<path d="${band(r, 1.6)}"/><path data-part="${n}" d="${band(r, 3)}" opacity="0"/>`).join("")}
  <g data-part="card"><path d="${CARD}"/><rect class="ko" ${CHIP}/><rect class="ko dt" x="9" y="30" width="11" height="2" rx="1"/></g>`,
  line: `
  ${WAVES.map(([n, r]) => `<path d="${arc(r)}"/><path data-part="${n}" class="lit" d="${band(r, 3.2)}" opacity="0"/>`).join("")}
  <g data-part="card"><path class="s" d="${CARD}"/><rect class="s lt" ${CHIP}/><path class="dt" d="M10 31 H19"/></g>`,
  parts: { wave1: null, wave2: null, wave3: null, card: null },
  motion: [
    { verb: "slide", sfx: "success", part: "card", by: [2, 0], hold: 80, material: "switch" },
    { verb: "light", sequence: ["wave1", "wave2", "wave3"], fill: true, hold: 360, tone: "ping", delay: 120 },
  ],
  pen: { 6: [19.4, 6.4] },
};
