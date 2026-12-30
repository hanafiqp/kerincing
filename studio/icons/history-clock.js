import { solid } from "./kit.js";
const C = { base: "#D35BD8", shade: "#A83BAE", light: "#FBE3FB", hand: "#5E1661" };
const disc = (cx, cy, r) => `M${cx - r} ${cy} A${r} ${r} 0 1 0 ${cx + r} ${cy} A${r} ${r} 0 1 0 ${cx - r} ${cy} Z`;
// A clock whose rim is a turning-back arrow: the ring runs from 160 deg round to 215 deg,
// with an arrowhead at the upper-left end pointing counter-clockwise. Centre (25, 24).
const RIM = "M10.26 13.67 A18 18 0 1 1 8.09 30.16 L12.31 28.62 A13.5 13.5 0 1 0 13.94 16.25 L15.99 17.69 L7.79 21.1 L8.21 12.23 Z";
const FACE = disc(25, 24, 13.6);
export default {
  name: "history-clock", label: "History", group: "Time", story: "Hands and arrow wind time back", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <path d="${FACE}" fill="${C.light}"/>
  ${[0, 90, 180, 270].map((a) => `<rect class="dt" x="24" y="13.5" width="2" height="2.6" rx="1" fill="${C.shade}" transform="rotate(${a} 25 24)"/>`).join("")}
  <g data-part="rim">${solid(RIM, C, 1.6)}</g>
  <g data-part="hands"><path d="M25 24 V15.5 M25 24 L30.5 27" fill="none" stroke="${C.hand}" stroke-width="2.6" stroke-linecap="round"/></g>
  <circle cx="25" cy="24" r="2.3" fill="${C.base}"/>
</svg>`,
  glyph: `
  <g data-part="rim"><path d="${RIM}"/></g>
  <g data-part="hands"><rect x="23.7" y="15" width="2.6" height="10.3" rx="1.3"/><rect x="23.7" y="22.5" width="2.6" height="8.6" rx="1.3" transform="rotate(-60 25 24)"/></g>
  <circle cx="25" cy="24" r="2.4"/>`,
  line: `
  <path class="s lt" d="${FACE}"/>
  <g data-part="rim"><path class="s" d="${RIM}"/></g>
  <g data-part="hands"><path d="M25 24 V16 M25 24 L30 27"/></g>
  <circle class="dot" cx="25" cy="24" r="2"/>`,
  parts: { rim: null, hands: null },
  motion: [
    { verb: "spin", part: "hands", pivot: [25, 24], dir: -1, turns: 2, duration: 1000, sound: "whirr" },
    { verb: "spin", part: "rim", pivot: [25, 24], dir: -1, turns: 1, duration: 1000, sound: "none" },
  ],
  pen: { 0: 0, 1: "M10.2 29.4 A15.7 15.7 0 1 0 12.1 15 L8.6 20 M8.4 13.4 L8.4 20.4 L15 17.8" },
};
