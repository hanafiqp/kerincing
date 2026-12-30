import { solid, gloss } from "./kit.js";
const C = { base: "#4C8DFF", shade: "#2C66CC", light: "#E2EDFF", led: "#FFC93C", dark: "#1F3F7A" };
// A network socket from the front: stepped opening for the plug's clip, spring contacts on top, a link light in each corner.
const PLATE = "M10 5 H38 A5 5 0 0 1 43 10 V38 A5 5 0 0 1 38 43 H10 A5 5 0 0 1 5 38 V10 A5 5 0 0 1 10 5 Z";
const HOLE = "M12.5 11 H35.5 A2 2 0 0 1 37.5 13 V26.5 A2 2 0 0 1 35.5 28.5 H32 V35 A2 2 0 0 1 30 37 H18 A2 2 0 0 1 16 35 V28.5 H12.5 A2 2 0 0 1 10.5 26.5 V13 A2 2 0 0 1 12.5 11 Z";
const PINS = [17.25, 24, 30.75];
const LED_L = `cx="11" cy="35" r="2.6"`, LED_R = `cx="37" cy="35" r="2.6"`;
export default {
  name: "ethernet-port", label: "Ethernet port", group: "AI & hardware", story: "Link lights flicker, then stay on", color: C.base, accent: C.led,
  body: "plastic", size: 0.5,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(PLATE, C, 1.6)}${gloss(10, 6.8, 12)}
  <path d="${HOLE}" fill="${C.dark}"/>
  ${PINS.map((x) => `<rect x="${x - 1.3}" y="11" width="2.6" height="8" rx="1.1" fill="${C.led}"/>`).join("")}
  <circle ${LED_L} fill="${C.light}"/><circle ${LED_R} fill="${C.light}"/>
  <circle data-part="ledL" ${LED_L} fill="#5CF08B" opacity="0"/><circle data-part="ledR" ${LED_R} fill="${C.led}" opacity="0"/>
</svg>`,
  glyph: `
  <path d="${PLATE}"/><path class="ko" d="${HOLE}"/>
  ${PINS.map((x) => `<rect x="${x - 1.4}" y="10" width="2.8" height="9" rx="1.1"/>`).join("")}
  <circle class="ko" ${LED_L}/><circle class="ko" ${LED_R}/>
  <circle data-part="ledL" cx="11" cy="35" r="1.5" opacity="0"/><circle data-part="ledR" cx="37" cy="35" r="1.5" opacity="0"/>`,
  line: `
  <path class="s" d="${PLATE}"/><path class="s lt" d="${HOLE}"/><path d="${PINS.map((x) => `M${x} 12 V18`).join(" ")}"/>
  <circle class="dot" cx="11" cy="35" r="1.6"/><circle class="dot" cx="37" cy="35" r="1.6"/>
  <circle data-part="ledL" class="lit" ${LED_L} opacity="0"/><circle data-part="ledR" class="lit" ${LED_R} opacity="0"/>`,
  parts: { ledL: null, ledR: null },
  motion: [
    { verb: "light", sfx: "click", glow: "ledL", blink: 1, hold: 900, tone: "none" },
    { verb: "light", sfx: "beep", glow: "ledR", blink: 4, hold: 300, delay: 200, tone: "none" },
  ],
  pen: { 0: [37.4, 7.4] },
};
