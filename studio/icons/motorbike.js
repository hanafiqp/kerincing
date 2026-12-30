import { solid, gloss } from "./kit.js";
const C = { base: "#E5484D", shade: "#B42A32", light: "#FFD5D6", tyre: "#3A3F4B", metal: "#8A93A6", lamp: "#FFF3C4" };
// Side view, facing right: two big wheels, tank-and-seat body between them, front fork up to the handlebar.
const BODY = "M6.5 22.5 A2.5 2.5 0 0 1 9 20 H18.5 L21 16.5 A2 2 0 0 1 22.7 15.5 H28 A3 3 0 0 1 30.8 17.4 L31.5 23 L27 31 H20.5 L16 25 H9 A2.5 2.5 0 0 1 6.5 22.5 Z";
const WB = [11, 33], WF = [37, 33];
export default {
  name: "motorbike", label: "Motorbike", group: "Vehicles", story: "Revs hard and pops a wheelie", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="bike">
    <path d="M37 33 L34 15 H38.5" fill="none" stroke="${C.metal}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
    <path class="dt" d="M17 31.5 H28" stroke="${C.metal}" stroke-width="2" stroke-linecap="round"/>
    ${solid(BODY, C, 1.4)}
    <path class="dt" d="M8 20 H18.5" stroke="${C.tyre}" stroke-width="2" opacity=".5"/>
    ${gloss(22, 17.2, 5)}
    <circle cx="39.5" cy="18.5" r="2.4" fill="${C.lamp}"/>
    <g data-part="wheelB"><circle cx="11" cy="33" r="6.5" fill="${C.tyre}"/><circle cx="11" cy="33" r="3.4" fill="${C.metal}"/><circle cx="11" cy="30.4" r="1.2" fill="${C.light}"/></g>
    <circle cx="37" cy="33" r="6.5" fill="${C.tyre}"/><circle cx="37" cy="33" r="3.4" fill="${C.metal}"/></g>
</svg>`,
  glyph: `
  <g data-part="bike">
    <path d="M35.8 33.2 L33 16.2 H38.5 V13.8 H32.5 A1.2 1.2 0 0 0 31.4 15.2 L34.4 33.6 Z"/>
    <path class="gap" d="${BODY}"/><path d="${BODY}"/>
    <circle class="ko" cx="39.5" cy="18.5" r="2"/>
    <g data-part="wheelB"><circle class="gap" cx="11" cy="33" r="6.5"/><circle cx="11" cy="33" r="6.5"/><circle class="ko" cx="11" cy="33" r="3.4"/><circle cx="11" cy="31" r="1.2"/></g>
    <circle class="gap" cx="37" cy="33" r="6.5"/><circle cx="37" cy="33" r="6.5"/><circle class="ko" cx="37" cy="33" r="3.4"/></g>`,
  line: `
  <g data-part="bike">
    <path d="M37 33 L34 15 H38.5"/>
    <path class="s" d="${BODY}"/>
    <circle class="s lt" cx="40" cy="19" r="2"/>
    <g data-part="wheelB"><circle class="s" cx="11" cy="33" r="6"/><circle class="dot" cx="11" cy="30" r="1"/></g>
    <circle class="s" cx="37" cy="33" r="6"/></g>`,
  parts: { bike: null, wheelB: "bike" },
  motion: [
    { verb: "spin", part: "wheelB", pivot: WB, turns: 3, duration: 1100, sound: "none" },
    { verb: "open", sfx: "engine", part: "bike", hinge: [11, 39.5], angle: -14, hold: 520, material: "soft" },
  ],
  pen: { 1: [21.2, 5.6] },
};
