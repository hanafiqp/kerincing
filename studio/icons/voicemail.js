import { solid, gloss } from "./kit.js";
const C = { base: "#FF8A3D", shade: "#DD6719", light: "#FFE9D8", led: "#FF4D4F" };
// Answering machine: a tape window with two reels joined by the tape (the voicemail sign), a message light.
const BODY = "M9.5 11 H38.5 A4.5 4.5 0 0 1 43 15.5 V35.5 A4.5 4.5 0 0 1 38.5 40 H9.5 A4.5 4.5 0 0 1 5 35.5 V15.5 A4.5 4.5 0 0 1 9.5 11 Z";
const WIN = `x="9" y="16" width="23.5" height="17" rx="3"`;
const REELS = [["reelL", 15.5], ["reelR", 26]];
const CY = 24.5, RR = 4.4;
export default {
  name: "voicemail", label: "Voicemail", group: "Communication", story: "Message light blinks, tape reels whirr", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(BODY, C)}
  <rect ${WIN} fill="${C.light}"/>
  <rect x="15.5" y="${CY + RR - 1.4}" width="10.5" height="1.4" fill="${C.shade}"/>
  ${REELS.map(([n, x]) => `<g data-part="${n}"><circle cx="${x}" cy="${CY}" r="${RR}" fill="${C.shade}"/><circle cx="${x}" cy="${CY}" r="1.3" fill="${C.light}"/>
    <rect class="dt" x="${x - 0.7}" y="${CY - RR + 0.6}" width="1.4" height="2.2" rx=".7" fill="${C.light}"/></g>`).join("")}
  <circle cx="37.5" cy="20" r="2.4" fill="${C.shade}"/>
  <circle data-part="led" cx="37.5" cy="20" r="2.4" fill="${C.led}" opacity="0"/>
  <rect class="dt" x="35" y="27" width="5" height="2.4" rx="1.2" fill="${C.light}"/>
  ${gloss(10.5, 12.8, 9)}
</svg>`,
  glyph: `
  <path d="${BODY}"/>
  <rect class="ko" ${WIN}/>
  <rect x="15.5" y="${CY + RR - 2}" width="10.5" height="2"/>
  ${REELS.map(([n, x]) => `<g data-part="${n}"><circle cx="${x}" cy="${CY}" r="${RR}"/><circle class="ko" cx="${x}" cy="${CY}" r="1.4"/>
    <rect class="ko" x="${x - 0.8}" y="${CY - RR + 0.7}" width="1.6" height="2" rx=".8"/></g>`).join("")}
  <circle class="ko" cx="37.5" cy="20" r="2.4"/>
  <circle data-part="led" cx="37.5" cy="20" r="1.4" opacity="0"/>`,
  line: `
  <path class="s" d="${BODY}"/>
  <rect class="s lt" ${WIN}/>
  <path d="M15.5 ${CY + RR} H26"/>
  ${REELS.map(([n, x]) => `<g data-part="${n}"><circle class="s" cx="${x}" cy="${CY}" r="${RR}"/><rect class="s lt" x="${x - 1.7}" y="${CY - 1.7}" width="3.4" height="3.4" rx=".9"/></g>`).join("")}
  <circle class="dot" cx="37.5" cy="20" r="1.4"/>
  <circle data-part="led" class="lit" cx="37.5" cy="20" r="2.6" opacity="0"/>`,
  parts: { reelL: null, reelR: null, led: null },
  motion: [
    { verb: "light", sfx: "beep", glow: "led", blink: 2, hold: 500, tone: "none" },
    { verb: "spin", part: "reelL", pivot: [15.5, CY], turns: 2, duration: 1000, sound: "whirr", delay: 200 },
    { verb: "spin", part: "reelR", pivot: [26, CY], turns: 2, duration: 1000, sound: "none", delay: 200 },
  ],
  pen: { 0: [37.4, 7.4], 4: "M15.5 24.04 L15.5 24.96 M15.04 24.5 L15.96 24.5", 6: "M25.54 24.5 L26.46 24.5 M26 24.04 L26 24.96" },
};
