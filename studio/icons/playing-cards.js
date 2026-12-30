import { solid, gloss } from "./kit.js";
const C = { base: "#7C5CFF", shade: "#5A3BD9", light: "#E7E0FF", heart: "#FF4D5E", heartShade: "#D9303F", paper: "#FFF8E8", edge: "#E9DCC0" };
const rr = (x, y, w, h, r) => `M${x + r} ${y} H${x + w - r} A${r} ${r} 0 0 1 ${x + w} ${y + r} V${y + h - r} A${r} ${r} 0 0 1 ${x + w - r} ${y + h} H${x + r} A${r} ${r} 0 0 1 ${x} ${y + h - r} V${y + r} A${r} ${r} 0 0 1 ${x + r} ${y} Z`;
// A hand of three cards fanned from one corner point: two backs behind, the ace of hearts in front.
const CARD = rr(14.5, 11, 19, 27, 2.6);
const FAN = [24, 41];
const tilt = (a) => `transform="rotate(${a} ${FAN[0]} ${FAN[1]})"`;
const HEART = "M24 30.5 C18.4 26.4 17 23.4 17 21.4 C17 19.2 18.8 17.4 21 17.4 C22.3 17.4 23.4 18.1 24 19.2 C24.6 18.1 25.7 17.4 27 17.4 C29.2 17.4 31 19.2 31 21.4 C31 23.4 29.6 26.4 24 30.5 Z";
const back = (a) => `<g ${tilt(a)}>${solid(CARD, C, 1.2)}<path class="dt" d="${rr(17, 13.5, 14, 22, 1.6)}" fill="none" stroke="${C.light}" stroke-width="1.6" opacity=".7"/></g>`;
export default {
  name: "playing-cards", label: "Playing cards", group: "Games & toys", story: "Cards fan out wide, the ace pops", color: C.base, accent: C.heart,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="cardL">${back(-18)}</g>
  <g data-part="cardR">${back(18)}</g>
  <g data-part="ace">${solid(CARD, { base: C.paper, shade: C.edge }, 1.2)}
    <path class="dt" d="M17.6 13.6 L18.8 15.6 L20 13.6 Z M28 35.4 L29.2 33.4 L30.4 35.4 Z" fill="${C.heart}"/>
    <g data-part="heart"><path d="${HEART}" fill="${C.heart}"/><path class="hl" d="M19.4 20.6 A2 2 0 0 1 21.2 19.4" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="1.6" stroke-linecap="round"/></g></g>
</svg>`,
  glyph: `
  <g data-part="cardL"><path d="${CARD}" ${tilt(-18)}/></g>
  <g data-part="cardR"><path class="gap" d="${CARD}" ${tilt(18)}/><path d="${CARD}" ${tilt(18)}/></g>
  <g data-part="ace"><path class="gap" d="${CARD}"/><path d="${CARD}"/><g data-part="heart"><path class="ko" d="${HEART}"/></g></g>`,
  line: `
  <g data-part="cardL"><path class="s" d="${CARD}" ${tilt(-18)}/></g>
  <g data-part="cardR"><path class="s" d="${CARD}" ${tilt(18)}/></g>
  <g data-part="ace"><path class="s lt" d="${CARD}"/><g data-part="heart"><path class="s ac" d="${HEART}"/></g></g>`,
  parts: { cardL: null, cardR: null, ace: null, heart: "ace" },
  // The two back cards turn out around the corner the hand holds, then close; the heart on the ace pops.
  motion: [
    { verb: "open", part: "cardL", hinge: FAN, angle: -11, hold: 420, material: "paper", sfx: "rustle" },
    { verb: "open", part: "cardR", hinge: FAN, angle: 11, hold: 420, material: "paper", sfx: "none" },
    { verb: "pop", part: "heart", scale: 1.35, delay: 220 },
  ],
  pen: { 0: [75.2, 6.4], 1: [19.4, 6.4] },
};
