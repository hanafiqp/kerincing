import { solid, gloss } from "./kit.js";
const C = { base: "#2DB36F", shade: "#1E8A52", light: "#D2F5E0", tyre: "#3A3F4B", steam: "#F4F7FA" };
// Steam locomotive, side view, facing right: cab, boiler, chimney and cow-catcher are one shape.
const BODY = "M6 31 V12.5 H5.5 A1.5 1.5 0 0 1 5.5 9.5 H18.5 A1.5 1.5 0 0 1 18.5 12.5 H18 V18 H31 V12 H30.5 A1.5 1.5 0 0 1 30.5 9 H37.5 A1.5 1.5 0 0 1 37.5 12 H37 V18 H38 A4 4 0 0 1 42 22 V29 L44.5 34 A1 1 0 0 1 43.6 35.5 H38.5 V31 Z";
const WINDOW = "M10.5 14.5 H14 A1.5 1.5 0 0 1 15.5 16 V21.5 H9 V16 A1.5 1.5 0 0 1 10.5 14.5 Z";
const PUFF = "M29.5 10.5 A3.2 3.2 0 0 1 31.2 4.6 A4 4 0 0 1 38.8 4.2 A3.3 3.3 0 0 1 41 10.5 Z";
const WB = [12, 34], WF = [30, 34];
const wheel = (part, [cx, cy]) => `<g data-part="${part}">
    <circle cx="${cx}" cy="${cy}" r="5.5" fill="${C.tyre}"/><circle cx="${cx}" cy="${cy}" r="3" fill="${C.shade}"/>
    <circle cx="${cx}" cy="${cy - 2.8}" r="1.3" fill="${C.light}"/></g>`;
export default {
  name: "train", label: "Train", group: "Vehicles", story: "Wheels roll, chimney puffs, whistle toots", color: C.base,
  body: "metal", size: 4,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="steam"><path data-part="puff" d="${PUFF}" fill="${C.steam}" opacity="0"/></g>
  ${solid(BODY, C, 1.5)}
  <path d="${WINDOW}" fill="${C.light}"/>
  <rect class="dt" x="23" y="18" width="1.8" height="13" fill="${C.shade}"/><rect class="dt" x="29" y="18" width="1.8" height="13" fill="${C.shade}"/>
  <rect class="dt" x="38.6" y="22" width="2.4" height="3.4" rx="1" fill="#FFE6A3"/>
  ${gloss(20, 20, 9)}
  ${wheel("wheelB", WB)}
  ${wheel("wheelF", WF)}
  <rect class="dt" x="12" y="30.4" width="18" height="1.6" rx=".8" fill="${C.tyre}"/>
</svg>`,
  glyph: `
  <g data-part="steam"><path data-part="puff" d="${PUFF}" opacity="0"/></g>
  <path d="${BODY}"/><path class="ko" d="${WINDOW}"/>
  <rect class="ko dt" x="38.6" y="22" width="2.4" height="3.4" rx="1"/>
  <g data-part="wheelB"><circle class="gap" cx="12" cy="34" r="5.5"/><circle cx="12" cy="34" r="5.5"/><circle class="ko" cx="12" cy="31.4" r="1.6"/></g>
  <g data-part="wheelF"><circle class="gap" cx="30" cy="34" r="5.5"/><circle cx="30" cy="34" r="5.5"/><circle class="ko" cx="30" cy="31.4" r="1.6"/></g>`,
  line: `
  <g data-part="steam"><path data-part="puff" class="s lt" d="${PUFF}" opacity="0"/></g>
  <path class="s" d="${BODY}"/><path class="s lt" d="${WINDOW}"/>
  <g data-part="wheelB"><circle class="s" cx="12" cy="34" r="5"/><circle class="dot" cx="12" cy="31.6" r="1"/></g>
  <g data-part="wheelF"><circle class="s" cx="30" cy="34" r="5"/><circle class="dot" cx="30" cy="31.6" r="1"/></g>`,
  parts: { steam: null, puff: "steam", wheelB: null, wheelF: null },
  motion: [
    { verb: "spin", sfx: "train", part: "wheelB", pivot: WB, turns: 2, duration: 1100, sound: "none" },
    { verb: "spin", part: "wheelF", pivot: WF, turns: 2, duration: 1100, sound: "none" },
    { verb: "slide", part: "steam", by: [3, -4], hold: 700, material: "none" },
    { verb: "light", glow: "puff", hold: 300, tone: "none", delay: 60 },
  ],
  pen: { 1: [51.2, 7.4] },
};
