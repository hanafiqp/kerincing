import { solid, gloss } from "./kit.js";
const C = { base: "#06B6D4", shade: "#0890A8", light: "#D3F6FC" };
// A pill-shaped camera on a short neck and a clip foot. It turns to look, then the light blinks for a snap.
const HEAD = "M16 8 H32 A10 10 0 0 1 32 28 H16 A10 10 0 0 1 16 8 Z";
const NECK = `x="21" y="25" width="6" height="12"`;
const FOOT = `x="12" y="36" width="24" height="6" rx="3"`;
const LENS = `cx="24" cy="18" r="6.5"`;
const EYE = `cx="24" cy="18" r="2.8"`;
export default {
  name: "webcam", label: "Webcam", group: "Devices", story: "Turns to you, light blinks, snap", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <rect ${NECK} fill="${C.shade}"/>
  ${solid(`M15 36 H33 A3 3 0 0 1 33 42 H15 A3 3 0 0 1 15 36 Z`, C, 1.2)}
  <g data-part="head">${solid(HEAD, C, 1.6)}
    <circle ${LENS} fill="${C.light}"/><circle ${EYE} fill="${C.shade}"/>
    <circle class="dt" cx="12.5" cy="18" r="1.2" fill="${C.shade}"/>
    <circle cx="35.5" cy="18" r="1.6" fill="${C.shade}"/>
    <circle data-part="led" cx="35.5" cy="18" r="2.2" fill="#7CFF8A" opacity="0"/>
    ${gloss(15, 10, 6)}</g>
</svg>`,
  glyph: `
  <rect ${NECK}/><rect ${FOOT}/>
  <g data-part="head"><path class="gap" d="${HEAD}"/><path d="${HEAD}"/><circle class="ko" ${LENS}/><circle ${EYE}/>
    <circle class="ko dt" cx="12.5" cy="18" r="1.2"/>
    <circle class="ko" cx="35.5" cy="18" r="1.6"/><circle data-part="led" cx="35.5" cy="18" r="2.4" opacity="0"/></g>`,
  line: `
  <rect class="s" ${NECK}/><rect class="s" ${FOOT}/>
  <g data-part="head"><path class="s" d="${HEAD}"/><circle class="s lt" ${LENS}/><circle class="s" ${EYE}/>
    <circle class="dot" cx="35.5" cy="18" r="1.4"/><circle data-part="led" class="lit" cx="35.5" cy="18" r="2.4" opacity="0"/></g>`,
  parts: { head: null, led: "head" },
  motion: [
    { verb: "ring", part: "head", pivot: [24, 30], style: "swing", amp: 7, cycles: 1, tone: "none" },
    { verb: "light", sfx: "shutter", glow: "led", blink: 1, hold: 500, delay: 250 },
  ],
  pen: { 1: "M34.7 39 L13.3 39", 2: [21.2, 6.7] },
};
