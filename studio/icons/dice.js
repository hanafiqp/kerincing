import { solid, gloss } from "./kit.js";
const C = { base: "#FF5A5F", shade: "#D63C43", light: "#FFE3E4" };
const rr = (x, y, w, h, r) => `M${x + r} ${y} H${x + w - r} A${r} ${r} 0 0 1 ${x + w} ${y + r} V${y + h - r} A${r} ${r} 0 0 1 ${x + w - r} ${y + h} H${x + r} A${r} ${r} 0 0 1 ${x} ${y + h - r} V${y + r} A${r} ${r} 0 0 1 ${x + r} ${y} Z`;
// One big die seen face-on. The diagonal three pips always show; the two other corners of the five
// are decoration, so at 24px it reads as a clean "three" and larger as a "five".
const DIE = rr(8.5, 11, 31, 31, 6.5);
const MAIN = [[16.5, 19], [24, 26.5], [31.5, 34]];
const EXTRA = [[31.5, 19], [16.5, 34]];
export default {
  name: "dice", label: "Dice", group: "Games & toys", story: "Die hops, tumbles and clacks down", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="toss"><g data-part="die">${solid(DIE, C, 1.8)}
    ${MAIN.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.8" fill="${C.light}"/>`).join("")}
    ${EXTRA.map(([x, y]) => `<circle class="dt" cx="${x}" cy="${y}" r="2.8" fill="${C.light}"/>`).join("")}
    ${gloss(15, 13.4, 10)}</g></g>
</svg>`,
  glyph: `
  <g data-part="toss"><g data-part="die"><path d="${DIE}"/>
    ${MAIN.map(([x, y]) => `<circle class="ko" cx="${x}" cy="${y}" r="2.9"/>`).join("")}
    ${EXTRA.map(([x, y]) => `<circle class="ko dt" cx="${x}" cy="${y}" r="2.9"/>`).join("")}</g></g>`,
  line: `
  <g data-part="toss"><g data-part="die"><path class="s" d="${DIE}"/>
    ${MAIN.map(([x, y]) => `<circle class="dot" cx="${x}" cy="${y}" r="1.6"/>`).join("")}
    ${EXTRA.map(([x, y]) => `<circle class="dot dt" cx="${x}" cy="${y}" r="1.6"/>`).join("")}</g></g>`,
  parts: { toss: null, die: "toss" },
  // The hop (outer group) and the tumble (inner group) are separate parts so both can run at once.
  // Default sounds tell it: the spin whirr is the rattle, the snap slide clicks on take-off and on landing.
  motion: [
    { verb: "slide", part: "toss", by: [0, -6], material: "switch", hold: 520 },
    { verb: "spin", part: "die", pivot: [24, 26.5], turns: 1, duration: 600, sound: "whirr" },
  ],
};
