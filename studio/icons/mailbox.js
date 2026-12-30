import { solid, gloss } from "./kit.js";
const C = { base: "#F57C20", shade: "#C75E0E", light: "#FFD9B8", flag: "#FFD23F", flagShade: "#D9A90F", dark: "#7A3606" };
const BODY = "M17 8 H39 A4 4 0 0 1 43 12 V23 A3 3 0 0 1 40 26 H16 A3 3 0 0 1 13 23 V12 A4 4 0 0 1 17 8 Z";
const POST = `x="25" y="24" width="6" height="20" rx="2"`;
// Front door seen at an angle: a tall arch, hinged on its bottom edge.
const DOOR = "M11 26 A1.5 1.5 0 0 1 9.5 24.5 V12.5 A3 4.5 0 0 1 15.5 12.5 V24.5 A1.5 1.5 0 0 1 14 26 Z";
const MOUTH = "M11 26 V13 A2.8 4.2 0 0 1 16 13 V26 Z";
// Flag arm lies along the side, pivot at the back; it swings up.
const FLAG = "M26.5 16.5 H29 A1.5 1.5 0 0 1 30.5 18 V19.8 H38 A1.2 1.2 0 0 1 38 22.2 H26.5 A1.5 1.5 0 0 1 25 20.7 V18 A1.5 1.5 0 0 1 26.5 16.5 Z";
export default {
  name: "mailbox", label: "Mailbox", group: "Office & tech", story: "Flag lifts, door drops open", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <rect ${POST} fill="${C.shade}"/>
  <rect class="dt" x="21" y="41" width="14" height="3" rx="1.5" fill="${C.shade}"/>
  ${solid(BODY, C)}${gloss(18, 10.5, 14)}
  <path class="sh" d="${MOUTH}" fill="${C.dark}"/>
  <g data-part="door">${solid(DOOR, { base: C.light, shade: C.shade }, 1.4)}</g>
  <g data-part="flag">${solid(FLAG, { base: C.flag, shade: C.flagShade }, 1.2)}<circle class="dt" cx="37.5" cy="21" r="1" fill="${C.flagShade}"/></g>
</svg>`,
  glyph: `
  <rect ${POST}/><rect class="dt" x="21" y="41" width="14" height="3" rx="1.5"/>
  <path d="${BODY}"/><path class="ko" d="${MOUTH}"/>
  <g data-part="door"><path class="gap" d="${DOOR}"/><path d="${DOOR}"/></g>
  <g data-part="flag"><path class="gap" d="${FLAG}"/><path d="${FLAG}"/></g>`,
  line: `
  <rect class="s" ${POST}/><path class="dt" d="M21 42.5 H35"/>
  <path class="s" d="${BODY}"/><path class="s lt" d="${MOUTH}"/>
  <g data-part="door"><path class="s" d="${DOOR}"/></g>
  <g data-part="flag"><path class="s" d="${FLAG}"/></g>`,
  parts: { door: null, flag: null },
  motion: [
    { verb: "open", part: "flag", hinge: [38, 21], angle: 80, hold: 520, material: "hard" },
    { verb: "open", part: "door", hinge: [12.5, 26], angle: -55, delay: 160, hold: 380, material: "hard" },
  ],
  pen: { 0: "M28 25.3 L28 42.7", 2: [14, 6.5], 3: "M13.5 24.7 L13.5 11.99", 4: "M12.48 24.72 L12.73 9.3" },
};
