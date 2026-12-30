import { solid, gloss } from "./kit.js";
const C = { base: "#FF7A1A", shade: "#D45A00", light: "#FFE2C9", white: "#FFFBF3", whiteShade: "#E9DCC6", yolk: "#FFC21A", yolkShade: "#E59A00", grip: "#5A4636" };
// Frying pan seen from above with a fried egg in it. The egg is tossed up, flips over and lands, sizzling.
// A filled bar with round ends (the glyph layer has no strokes).
const bar = (x1, y1, x2, y2, w) => { const L = Math.hypot(x2 - x1, y2 - y1), r = w / 2, nx = (-(y2 - y1) / L) * r, ny = ((x2 - x1) / L) * r, f = (v) => +v.toFixed(2);
  return `M${f(x1 + nx)} ${f(y1 + ny)} L${f(x2 + nx)} ${f(y2 + ny)} A${r} ${r} 0 0 0 ${f(x2 - nx)} ${f(y2 - ny)} L${f(x1 - nx)} ${f(y1 - ny)} A${r} ${r} 0 0 0 ${f(x1 + nx)} ${f(y1 + ny)} Z`; };
const disc = (cx, cy, r) => `M${cx - r} ${cy} A${r} ${r} 0 1 0 ${cx + r} ${cy} A${r} ${r} 0 1 0 ${cx - r} ${cy} Z`;
const PAN = disc(19, 27, 14.5);
const HANDLE = bar(31, 20.5, 44.5, 12, 5);
const EGG = "M12 27 C11 22 15 19.5 19 20.5 C22.5 19 27 21 26.5 25 C28 28.5 25.5 33.5 20.5 33 C16.5 34.5 12.5 31.5 12 27 Z";
const YOLK = disc(19.5, 26.5, 3.6);
export default {
  name: "frying-pan", label: "Frying pan", group: "Restaurant & bar", story: "Egg tosses up, flips and sizzles", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <path d="${HANDLE}" fill="${C.grip}"/>
  ${solid(PAN, C, 1.6)}
  <circle class="sh" cx="19" cy="27" r="11.5" fill="${C.shade}"/>
  <g data-part="toss"><g data-part="egg"><path d="${EGG}" fill="${C.white}"/>
      <path d="${YOLK}" fill="${C.yolk}"/><circle class="hl" cx="18.3" cy="25.3" r="1.1" fill="#fff" opacity=".7"/></g>
    <g data-part="eggBack" opacity="0"><path d="${EGG}" fill="${C.whiteShade}"/><circle class="dt" cx="19.5" cy="26.5" r="3" fill="${C.yolkShade}" opacity=".35"/></g></g>
  ${gloss(10, 18, 4)}
</svg>`,
  glyph: `
  <path d="${HANDLE}"/>
  <path d="${PAN}"/>
  <g data-part="toss"><g data-part="egg"><path class="ko" d="${EGG}"/><path d="${YOLK}"/></g>
    <g data-part="eggBack" opacity="0"><path class="ko" d="${EGG}"/></g></g>`,
  line: `
  <path class="s" d="${HANDLE}"/>
  <path class="s" d="${PAN}"/>
  <g data-part="toss"><g data-part="egg"><path class="s lt" d="${EGG}"/><path class="s" d="${YOLK}"/></g>
    <g data-part="eggBack" opacity="0"><path class="s lt" d="${EGG}"/></g></g>`,
  parts: { toss: null, egg: "toss", eggBack: "toss" },
  motion: [
    { verb: "pop", part: "toss", scale: 1.35, tone: "none" },
    { verb: "open", sfx: "sizzle", part: "egg", hinge: [19.5, 26.5], mode: "fold", axis: "y", fold: -1, back: "eggBack", hold: 160, material: "soft" },
  ],
  pen: { 0: "M45.51 11.36 L29.99 21.14", 1: [60.2, 6.6] },
};
