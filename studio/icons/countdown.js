import { solid } from "./kit.js";
const C = { base: "#6366F1", shade: "#4346C8", light: "#E3E4FF", lamp: "#FFD34D" };
// Countdown box: a chunky timer with a start button on top and three lamps that
// light one after another with rising beeps: three, two, one, go.
const BODY = "M10 12 H38 A5 5 0 0 1 43 17 V34 A5 5 0 0 1 38 39 H10 A5 5 0 0 1 5 34 V17 A5 5 0 0 1 10 12 Z";
const SCREEN = `x="9.5" y="17" width="29" height="15.5" rx="3.5"`;
const BUTTON = "M19 6.5 H29 A2.5 2.5 0 0 1 31.5 9 V13 H16.5 V9 A2.5 2.5 0 0 1 19 6.5 Z";
const XS = [16, 24, 32];
const lamp = (x, attrs) => `<circle cx="${x}" cy="24.75" r="3.4" ${attrs}/>`;
export default {
  name: "countdown", label: "Countdown", group: "Time", story: "Button, three beeps light up: go!", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <path data-part="button" d="${BUTTON}" fill="${C.shade}"/>
  <rect class="dt" x="10" y="38" width="6" height="4.5" rx="1.5" fill="${C.shade}"/><rect class="dt" x="32" y="38" width="6" height="4.5" rx="1.5" fill="${C.shade}"/>
  ${solid(BODY, C)}
  <rect ${SCREEN} fill="${C.light}"/>
  ${XS.map((x) => lamp(x, `fill="${C.base}" opacity=".35"`)).join("")}
  ${XS.map((x, i) => `<circle data-part="lamp${i + 1}" cx="${x}" cy="24.75" r="3.4" fill="${C.lamp}" opacity="0"/>`).join("")}
</svg>`,
  glyph: `
  <path data-part="button" d="${BUTTON}"/>
  <rect class="dt" x="10" y="38" width="6" height="4.5" rx="1.5"/><rect class="dt" x="32" y="38" width="6" height="4.5" rx="1.5"/>
  <path class="gap" d="${BODY}"/><path d="${BODY}"/><rect class="ko" ${SCREEN}/>
  ${XS.map((x) => lamp(x, "")).join("")}
  ${XS.map((x, i) => `<circle data-part="lamp${i + 1}" class="lit" cx="${x}" cy="24.75" r="3.4" opacity="0"/>`).join("")}`,
  line: `
  <path data-part="button" class="s" d="${BUTTON}"/>
  <path class="s" d="${BODY}"/><rect class="s lt" ${SCREEN}/>
  ${XS.map((x) => `<circle class="dot" cx="${x}" cy="24.75" r="1.6"/>`).join("")}
  ${XS.map((x, i) => `<circle data-part="lamp${i + 1}" class="s lit" cx="${x}" cy="24.75" r="3.4" opacity="0"/>`).join("")}`,
  parts: { button: null, lamp1: null, lamp2: null, lamp3: null },
  motion: [{ verb: "light", press: "button", sequence: ["lamp1", "lamp2", "lamp3"], hold: 420, tone: "none" }],
  pen: { 1: [37.4, 7.4], 2: [14, 6.1] },
};
