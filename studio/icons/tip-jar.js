import { solid, gloss } from "./kit.js";
const C = { base: "#FFB020", shade: "#D98A00", light: "#FFF0C2", glass: "#DDF3F7", glassShade: "#A9D6DF" };
// Glass jar with a slotted lid and coins inside; a coin hovers over the slot and drops in.
const JAR = "M15 16 H33 V18.5 C36.8 20.5 38 23.5 38 27.5 V40 A4 4 0 0 1 34 44 H14 A4 4 0 0 1 10 40 V27.5 C10 23.5 11.2 20.5 15 18.5 Z";
const LID = "M15.5 11.5 H32.5 A2 2 0 0 1 34.5 13.5 V15 A2 2 0 0 1 32.5 17 H15.5 A2 2 0 0 1 13.5 15 V13.5 A2 2 0 0 1 15.5 11.5 Z";
const COINS = [[17.5, 39.3, 3.3], [30.5, 39.3, 3.3], [24, 37.8, 3.8], [20.5, 31.8, 3.2]];
const coins = (cls, k = 0) => COINS.map(([x, y, r]) => `<circle ${cls} cx="${x}" cy="${y}" r="${r - k}"/>`).join("");
export default {
  name: "tip-jar", label: "Tip jar", group: "Concierge", story: "Coin drops through the slot, clinks", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="coin"><circle cx="24" cy="7.5" r="3.8" fill="${C.base}"/><rect class="dt" x="23.2" y="5.5" width="1.6" height="4" rx=".8" fill="${C.shade}"/></g>
  ${solid(JAR, { base: C.glass, shade: C.glassShade }, 1.5)}
  ${coins(`fill="${C.base}" stroke="${C.shade}" stroke-width="1"`)}
  <rect class="hl" x="12.8" y="27" width="1.8" height="8" rx=".9" fill="#fff" opacity=".7"/>
  ${solid(LID, C, 1.2)}
  <rect x="19" y="13.2" width="10" height="2" rx="1" fill="${C.shade}"/>
</svg>`,
  glyph: `
  <g data-part="coin"><circle cx="24" cy="7.5" r="3.8"/></g>
  <path d="${JAR}"/><path class="ko" d="M15 28 C15 25 16 23 18.3 21.5 H29.7 C32 23 33 25 33 28 V30.5 C31 29.5 29 29.5 27.3 31 C25.5 29 22 28.5 19.5 30.2 C18 29.6 16.5 29.8 15 30.5 Z"/>
  <path class="gap" d="${LID}"/><path d="${LID}"/><rect class="ko" x="19" y="13.2" width="10" height="2" rx="1"/>`,
  line: `
  <g data-part="coin"><circle class="s" cx="24" cy="7.5" r="3.6"/></g>
  <path class="s lt" d="${JAR}"/>
  ${coins('class="s"', 0.2)}
  <path class="s" d="${LID}"/><path d="M20 14.25 H28"/>`,
  parts: { coin: null },
  motion: [{ verb: "slide", sfx: "coin", part: "coin", by: [0, 10], hold: 360, material: "none" }],
  pen: { 1: [25.4, 7.1], 6: "M14.8 14.25 L33.2 14.25" },
};
