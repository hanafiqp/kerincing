import { solid, gloss } from "./kit.js";
const C = { base: "#26A86A", shade: "#1A7D4E", light: "#D4F5E3", tyre: "#3A3F4B", dark: "#1E5E3E", lamp: "#FFE6A3" };
// Hotel shuttle, side view, front on the right: rear window, sliding side door, windshield.
const BODY = "M7 8 H30 C32 8 33.6 9 34.6 10.6 L40 19 H41 A3 3 0 0 1 44 22 V34 A2 2 0 0 1 42 36 H40.2 A5.2 5.2 0 0 0 29.8 36 H16.2 A5.2 5.2 0 0 0 5.8 36 A2 2 0 0 1 4 34 V11 A3 3 0 0 1 7 8 Z";
const SHIELD = "M33 11.5 H33.5 L38.6 19.5 H33 Z";
const DOOR = { x: 17.5, y: 11.5, width: 11.5, height: 21.5, rx: 2 }; // 3+ units clear of roof and sill
const attrs = (o) => Object.entries(o).map(([k, v]) => `${k}="${v}"`).join(" ");
const wheel = (part, cx) => `<g data-part="${part}"><circle cx="${cx}" cy="36" r="4.5" fill="${C.tyre}"/>
    <rect class="dt" x="${cx - 0.7}" y="32.4" width="1.4" height="7.2" rx=".7" fill="${C.light}"/><circle cx="${cx}" cy="36" r="1.3" fill="${C.light}"/></g>`;
export default {
  name: "shuttle-van", label: "Shuttle van", group: "Concierge", story: "Engine starts, side door slides open", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    ${solid(BODY, C, 1.5)}
  <rect x="6.5" y="11.5" width="8" height="9.5" rx="1.5" fill="${C.light}"/>
  <path d="${SHIELD}" fill="${C.light}"/>
  <rect ${attrs(DOOR)} fill="${C.dark}"/>
  <rect class="dt" x="41.6" y="25" width="2.4" height="3" rx="1" fill="${C.lamp}"/>
  <g data-part="door"><rect class="sh" x="17.5" y="11.5" width="11.5" height="22.5" rx="2" fill="${C.shade}"/><rect ${attrs(DOOR)} fill="${C.base}"/>
    <rect x="20" y="14" width="6.5" height="7" rx="1.5" fill="${C.light}"/><rect class="dt" x="25.5" y="24.5" width="2" height="1.2" rx=".6" fill="${C.shade}"/></g>
  ${gloss(6.5, 25, 8)}
  ${wheel("wheelB", 11)}
  ${wheel("wheelF", 35)}
</svg>`,
  glyph: `
    <path class="gap" d="${BODY}"/><path d="${BODY}"/>
  <rect class="ko" x="6.5" y="11.5" width="8" height="9.5" rx="1.5"/><path class="ko" d="${SHIELD}"/>
  <rect class="ko" ${attrs(DOOR)}/>
  <g data-part="door"><rect class="gap" ${attrs(DOOR)}/><rect ${attrs(DOOR)}/><rect class="ko" x="20" y="14" width="6.5" height="7" rx="1.5"/></g>
  <g data-part="wheelB"><circle class="gap" cx="11" cy="36" r="4.5"/><circle cx="11" cy="36" r="4.5"/><circle class="ko" cx="11" cy="36" r="1.4"/></g>
  <g data-part="wheelF"><circle class="gap" cx="35" cy="36" r="4.5"/><circle cx="35" cy="36" r="4.5"/><circle class="ko" cx="35" cy="36" r="1.4"/></g>`,
  line: `
    <path class="s" d="${BODY}"/>
  <rect class="s lt" x="6.5" y="11.5" width="7.5" height="10" rx="2"/><path class="s lt" d="${SHIELD}"/>
  <rect class="s lt" ${attrs(DOOR)}/>
  <g data-part="door"><rect class="s" ${attrs(DOOR)}/></g>
  <g data-part="wheelB"><circle class="s lt" cx="11" cy="36" r="4"/></g>
  <g data-part="wheelF"><circle class="s lt" cx="35" cy="36" r="4"/></g>`,
  parts: { door: null, wheelB: null, wheelF: null },
  motion: [
    { verb: "spin", sfx: "engine", part: "wheelB", pivot: [11, 36], turns: 1, duration: 700, sound: "none" },
    { verb: "spin", part: "wheelF", pivot: [35, 36], turns: 1, duration: 700, sound: "none" },
    { verb: "slide", part: "door", by: [-7, 0], hold: 520, material: "drawer", delay: 850 },
  ],
  pen: { 0: [45.8, 7.4] },
};
