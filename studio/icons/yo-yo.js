import { solid } from "./kit.js";
const C = { base: "#FF4FA0", shade: "#D92F80", light: "#FFD6EA", string: "#8A6A7A" };
const disc = (cx, cy, r) => `M${cx - r} ${cy} A${r} ${r} 0 1 0 ${cx + r} ${cy} A${r} ${r} 0 1 0 ${cx - r} ${cy} Z`;
// Front view: a finger loop at the top, the string all the way out, the yo-yo at the bottom.
// It winds up to the hand and drops again: the string shortens (fold), the yo-yo slides up over it
// and its face turns two whole turns.
const CY = 31;
const BODY = disc(24, CY, 12.5);
const FACE = disc(24, CY, 6.2);
const SWIRL = `M15.4 ${CY - 3.6} A9.4 9.4 0 0 1 21 ${CY - 8.9}`;
const LOOP = disc(24, 7.6, 3.8);
export default {
  name: "yo-yo", label: "Yo-yo", group: "Games & toys", story: "Yo-yo winds up the string, drops", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <path d="${LOOP}" fill="none" stroke="${C.string}" stroke-width="1.8"/>
  <path data-part="string" d="M24 11.4 V${CY}" fill="none" stroke="${C.string}" stroke-width="1.8" stroke-linecap="round"/>
  <g data-part="yoyo"><g data-part="disc">${solid(BODY, C, 1.6)}
    <path d="${FACE}" fill="${C.light}"/><circle cx="24" cy="${CY}" r="2" fill="${C.shade}"/>
    <path class="hl" d="${SWIRL}" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="2.2" stroke-linecap="round"/></g></g>
</svg>`,
  glyph: `
  <path d="${LOOP}"/><circle class="ko" cx="24" cy="7.6" r="1.9"/>
  <rect data-part="string" x="23" y="11" width="2" height="${CY - 11}"/>
  <g data-part="yoyo"><g data-part="disc"><path d="${BODY}"/><path class="ko" d="${FACE}"/><circle cx="24" cy="${CY}" r="2"/>
    <path class="ko" d="M14.3 ${CY - 3.4} A10.2 10.2 0 0 1 20.8 ${CY - 9.8} L21.3 ${CY - 8} A8.4 8.4 0 0 0 16 ${CY - 2.7} Z"/></g></g>`,
  line: `
  <path class="s lt" d="${LOOP}"/>
  <path data-part="string" d="M24 11.4 V${CY}"/>
  <g data-part="yoyo"><g data-part="disc"><path class="s" d="${BODY}"/><path class="s lt" d="${FACE}"/><path d="${SWIRL}"/></g></g>`,
  parts: { string: null, yoyo: null, disc: "yoyo" },
  // Timed together: string and yo-yo both start up at 0 and start down at 540 ms (open: 240 + 300 hold;
  // slide: 300 + 240 hold), so the string's end stays hidden behind the yo-yo.
  motion: [
    { verb: "open", part: "string", hinge: [24, 11.4], mode: "fold", fold: 0.7, hold: 300, sfx: "none" },
    { verb: "slide", part: "yoyo", by: [0, -6.5], material: "none", hold: 240, sfx: "swoosh" },
    { verb: "spin", part: "disc", pivot: [24, CY], turns: 2, dir: -1, duration: 900, sound: "whirr" },
  ],
  pen: { 2: [43.4, 6.2] },
};
