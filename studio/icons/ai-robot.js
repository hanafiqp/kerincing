import { solid, gloss } from "./kit.js";
const C = { base: "#2FB4F5", shade: "#1886C4", light: "#E3F6FF", eye: "#174B6E", bulb: "#FFC93C", bulbShade: "#E0A10C" };
// A friendly robot head: antenna with a bulb, round ears, a pale face plate with two eyes.
const HEAD = "M15 14 H33 A8 8 0 0 1 41 22 V34 A8 8 0 0 1 33 42 H15 A8 8 0 0 1 7 34 V22 A8 8 0 0 1 15 14 Z";
const FACE = `x="12" y="20" width="24" height="15" rx="6"`;
const EAR_L = `x="3.5" y="23" width="8" height="10" rx="3"`, EAR_R = `x="36.5" y="23" width="8" height="10" rx="3"`;
export default {
  name: "ai-robot", label: "AI robot", group: "AI & hardware", story: "Robot tilts its head, blinks, bulb lights", color: C.base, accent: C.bulb,
  body: "metal", size: 0.9,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="head"><rect ${EAR_L} fill="${C.shade}"/><rect ${EAR_R} fill="${C.shade}"/>
    <rect x="22.6" y="8" width="2.8" height="8" fill="${C.shade}"/>
    <g data-part="bulb"><circle class="sh" cx="24" cy="8" r="4" fill="${C.bulbShade}"/><circle cx="24" cy="7.2" r="4" fill="${C.bulb}"/></g>
    ${solid(HEAD, C, 1.8)}<rect ${FACE} fill="${C.light}"/>${gloss(14, 16, 10)}
    <g data-part="eyes" fill="${C.eye}"><circle cx="18.5" cy="27.5" r="2.4"/><circle cx="29.5" cy="27.5" r="2.4"/></g></g>
</svg>`,
  glyph: `
  <g data-part="head"><rect ${EAR_L}/><rect ${EAR_R}/><rect x="22.5" y="8" width="3" height="8"/>
    <g data-part="bulb"><circle cx="24" cy="7.5" r="4"/></g>
    <path class="gap" d="${HEAD}"/><path d="${HEAD}"/><rect class="ko" ${FACE}/>
    <g data-part="eyes"><circle cx="18.5" cy="27.5" r="2.5"/><circle cx="29.5" cy="27.5" r="2.5"/></g></g>`,
  line: `
  <g data-part="head"><rect class="s" ${EAR_L}/><rect class="s" ${EAR_R}/><path d="M24 11 V14"/>
    <g data-part="bulb"><circle class="s ac" cx="24" cy="7.5" r="3.8"/></g>
    <path class="s" d="${HEAD}"/><rect class="s lt" ${FACE}/>
    <g data-part="eyes"><path d="M18.5 26 V29 M29.5 26 V29"/></g></g>`,
  parts: { head: null, bulb: "head", eyes: "head" },
  motion: [
    { verb: "ring", sfx: "beep", part: "head", pivot: [24, 40], style: "swing", amp: 9, cycles: 2, tone: "none" },
    { verb: "open", sfx: "none", part: "eyes", hinge: [24, 27.5], mode: "fold", fold: 0.15, hold: 40, delay: 240 },
    { verb: "pop", part: "bulb", scale: 1.35, delay: 480, tone: "none" },
  ],
  pen: { 4: [17, 7.4] },
};
