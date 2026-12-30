import { solid, gloss } from "./kit.js";
const C = { base: "#E879F9", shade: "#C04FD6", light: "#FBE3FF", accent: "#4ADE80" };
// Upright power bank: a bolt on its face, a row of three charge lights near the bottom, a port on top.
const BODY = "M17 4 H31 A5 5 0 0 1 36 9 V39 A5 5 0 0 1 31 44 H17 A5 5 0 0 1 12 39 V9 A5 5 0 0 1 17 4 Z";
const BOLT = "M26.5 11 L18 22 H23.5 L21.5 30 L30 19 H24.5 Z";
const STRIP = `x="16" y="34" width="16" height="6" rx="2"`;
const LEDS = [17.6, 22.2, 26.8];
const leds = (attrs) => LEDS.map((x, i) => `<rect data-part="led${i + 1}"${attrs} x="${x}" y="35.5" width="3.6" height="3" rx="1" opacity="0"/>`).join("");
export default {
  name: "power-bank", label: "Power bank", group: "Devices", story: "Lights fill up, bolt pops", color: C.base, accent: C.accent,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(BODY, C)}
  <rect class="dt" x="19" y="6.5" width="10" height="2.4" rx="1" fill="${C.shade}"/>
  <path data-part="bolt" d="${BOLT}" fill="${C.light}"/>
  <rect ${STRIP} fill="${C.light}"/>
  ${leds(` fill="${C.accent}"`)}
  ${gloss(15, 10.5, 5)}
</svg>`,
  glyph: `
  <path d="${BODY}"/><rect class="ko dt" x="19" y="6.5" width="10" height="2.4" rx="1"/>
  <path data-part="bolt" class="ko" d="${BOLT}"/>
  <rect class="ko" ${STRIP}/>${leds("")}`,
  line: `
  <path class="s" d="${BODY}"/><path class="dt" d="M20 7.5 H28"/>
  <path data-part="bolt" class="s lt" d="${BOLT}"/>
  <rect class="s lt" ${STRIP}/>${leds(' class="s ac"')}`,
  parts: { bolt: null, led1: null, led2: null, led3: null },
  motion: [
    { verb: "light", sequence: ["led1", "led2", "led3"], fill: true, hold: 500, tone: "beep" },
    { verb: "pop", sfx: "success", part: "bolt", scale: 1.2, delay: 1100 },
  ],
  pen: { 0: [23.6, 7.4], 3: "M17.3 37 L30.7 37" },
};
