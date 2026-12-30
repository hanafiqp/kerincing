import { solid } from "./kit.js";
const C = { base: "#9A6BFF", shade: "#7346D9", light: "#E8DEFF", tyre: "#FFD23F", truck: "#8A93A6", grip: "#3A3F4B" };
// Side view: a deck with kicked-up nose and tail, two trucks, four wheels (two show).
const DECK = "M4.5 18.6 A2 2 0 0 1 7.8 18 L11 23 H37 L40.2 18 A2 2 0 0 1 43.5 18.6 L40.8 26.4 A3.5 3.5 0 0 1 37.5 28.8 H10.5 A3.5 3.5 0 0 1 7.2 26.4 Z";
const WB = [14, 33], WF = [34, 33];
export default {
  name: "skateboard", label: "Skateboard", group: "Vehicles", story: "Wheels roll, then an ollie: pop and land", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="board">
    <path d="M11.5 28 H16.5 L15.5 30 H12.5 Z M31.5 28 H36.5 L35.5 30 H32.5 Z" fill="${C.truck}"/>
    ${solid(DECK, C, 1.2)}
    <path class="dt" d="M8.6 21 L11.6 25.6 H36.4 L39.4 21" fill="none" stroke="${C.grip}" stroke-width="1.6" stroke-linejoin="round" opacity=".6"/>
    <g data-part="wheelB"><circle cx="14" cy="33" r="4.4" fill="${C.tyre}"/><circle cx="14" cy="30.8" r="1.1" fill="#fff"/></g>
    <g data-part="wheelF"><circle cx="34" cy="33" r="4.4" fill="${C.tyre}"/><circle cx="34" cy="30.8" r="1.1" fill="#fff"/></g></g>
</svg>`,
  glyph: `
  <g data-part="board">
    <path d="M11.5 28 H16.5 L15.5 30 H12.5 Z M31.5 28 H36.5 L35.5 30 H32.5 Z"/>
    <path d="${DECK}"/>
    <g data-part="wheelB"><circle class="gap" cx="14" cy="33" r="4.4"/><circle cx="14" cy="33" r="4.4"/><circle class="ko" cx="14" cy="31.6" r="1.3"/></g>
    <g data-part="wheelF"><circle class="gap" cx="34" cy="33" r="4.4"/><circle cx="34" cy="33" r="4.4"/><circle class="ko" cx="34" cy="31.6" r="1.3"/></g></g>`,
  line: `
  <g data-part="board">
    <path class="s" d="${DECK}"/>
    <g data-part="wheelB"><circle class="s lt" cx="14" cy="33" r="4"/></g>
    <g data-part="wheelF"><circle class="s lt" cx="34" cy="33" r="4"/></g></g>`,
  parts: { board: null, wheelB: "board", wheelF: "board" },
  motion: [
    { verb: "spin", part: "wheelB", pivot: WB, turns: 2, duration: 700, sound: "whoosh" },
    { verb: "spin", part: "wheelF", pivot: WF, turns: 2, duration: 700, sound: "none" },
    { verb: "open", part: "board", hinge: [14, 37], angle: -14, lift: [0, -6], hold: 220, material: "hard", delay: 650 },
  ],
  pen: { 0: [20, 6.9] },
};
