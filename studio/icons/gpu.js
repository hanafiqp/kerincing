import { solid, gloss } from "./kit.js";
const C = { base: "#7AC943", shade: "#55962A", light: "#EEFADF", steel: "#B8C2CF", steelShade: "#8592A3", gold: "#F2B33D", blade: "#3F6E1F" };
// A graphics card lying flat: steel bracket on the left, two fans, gold contacts below.
const CARD = "M9 10 H40 A4 4 0 0 1 44 14 V32 A4 4 0 0 1 40 36 H9 Z";
const BRACKET = `x="4" y="7" width="5" height="34" rx="1.8"`;
const EDGE = `x="15" y="34" width="19" height="6.5" rx="1.5"`;
const FANS = [["fanA", 18.4], ["fanB", 34.6]], CY = 23, R = 7.4;
const f = (n) => +n.toFixed(2);
const at = (cx, r, a) => `${f(cx + r * Math.cos((a * Math.PI) / 180))} ${f(CY + r * Math.sin((a * Math.PI) / 180))}`;
// Three fat blades, so the turn shows.
const blades = (cx) => [-90, 30, 150].map((a) => `M${cx} ${CY} L${at(cx, 5.8, a - 22)} A5.8 5.8 0 0 1 ${at(cx, 5.8, a + 32)} Z`).join(" ");
const arms = (cx) => [-90, 30, 150].map((a) => `M${cx} ${CY} L${at(cx, 4, a)}`).join(" ");
export default {
  name: "gpu", label: "GPU", group: "AI & hardware", story: "Both fans spin up on the card", color: C.base, accent: C.gold,
  body: "plastic", size: 1.1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <rect ${EDGE} fill="${C.gold}"/>
  ${solid(CARD, C, 1.6)}<rect ${BRACKET} fill="${C.steel}"/>${gloss(13, 11.8, 12)}
  ${FANS.map(([n, x]) => `<circle cx="${x}" cy="${CY}" r="${R}" fill="${C.light}"/><g data-part="${n}"><path d="${blades(x)}" fill="${C.shade}"/><circle cx="${x}" cy="${CY}" r="2" fill="${C.blade}"/></g>`).join("")}
</svg>`,
  glyph: `
  <rect ${EDGE}/><path class="gap" d="${CARD}"/><path d="${CARD}"/><rect ${BRACKET}/>
  ${FANS.map(([n, x]) => `<circle class="ko" cx="${x}" cy="${CY}" r="${R}"/><g data-part="${n}"><path d="${blades(x)}"/></g>`).join("")}`,
  line: `
  <rect class="s ac" ${EDGE}/><path class="s" d="${CARD}"/><rect class="s lt" ${BRACKET}/>
  ${FANS.map(([n, x]) => `<circle class="s lt" cx="${x}" cy="${CY}" r="${R - 0.4}"/><g data-part="${n}"><path d="${arms(x)}"/></g>`).join("")}`,
  parts: { fanA: null, fanB: null },
  motion: [
    { verb: "spin", part: "fanA", pivot: [18.4, 23], turns: 3, duration: 1300, sound: "whirr" },
    { verb: "spin", sfx: "wind", part: "fanB", pivot: [34.6, 23], turns: 3, duration: 1300, delay: 90 },
  ],
  pen: { 0: "M16.3 37.25 L32.7 37.25", 1: [21.8, 7.4], 2: "M6.5 8.3 L6.5 39.7" },
};
