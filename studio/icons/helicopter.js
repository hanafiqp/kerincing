import { solid, gloss } from "./kit.js";
const C = { base: "#FFB627", shade: "#D98E00", light: "#FFF1CC", dark: "#4A5060", glass: "#CFE8FF" };
// Side view, nose to the right: big round cabin, tapered tail boom with a fin, skids below.
// Seen from the side the main rotor is a flat bar; the tail rotor faces us, so it can really spin.
const BODY = "M5.5 12.5 A1.5 1.5 0 0 1 8.3 11.8 L10.8 19 H20 A12 10 0 0 1 31 14 A12 10 0 0 1 31 34 H28 A10 9 0 0 1 19.6 30 L8.6 25.5 A1.5 1.5 0 0 1 7.5 24.4 Z";
const GLASS = "M32.5 17.5 H34.5 A8.5 6.5 0 0 1 41.4 23.5 H32.5 A1 1 0 0 1 31.5 22.5 V18.5 A1 1 0 0 1 32.5 17.5 Z";
const TR = [8.5, 15];
export default {
  name: "helicopter", label: "Helicopter", group: "Vehicles", story: "Rotors spin up, it lifts off and lands", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="heli">
    <path d="M24 32 V36 M37 32 V36" stroke="${C.dark}" stroke-width="2" stroke-linecap="round"/>
    <rect x="19" y="35.5" width="23" height="2.4" rx="1.2" fill="${C.dark}"/>
    <rect x="29" y="11.5" width="2" height="3.5" fill="${C.dark}"/>
    ${solid(BODY, C, 1.4)}
    <path d="${GLASS}" fill="${C.glass}"/>
    <rect class="dt" x="23.5" y="19.5" width="5" height="4" rx="1.2" fill="${C.light}"/>
    <rect class="dt" x="10" y="21" width="9" height="1.6" rx=".8" fill="${C.shade}"/>
    ${gloss(25, 17, 5)}
    <g data-part="rotor"><rect x="15" y="10.2" width="30" height="2.6" rx="1.3" fill="${C.dark}"/></g>
    <g data-part="tail"><rect x="7.5" y="10" width="2" height="10" rx="1" fill="${C.dark}"/></g></g>
</svg>`,
  glyph: `
  <g data-part="heli">
    <rect x="23" y="31" width="2" height="5"/><rect x="36" y="31" width="2" height="5"/>
    <rect x="19" y="35.5" width="23" height="2.6" rx="1.3"/>
    <rect x="29" y="11.5" width="2" height="3.5"/>
    <path class="gap" d="${BODY}"/><path d="${BODY}"/><path class="ko" d="${GLASS}"/>
    <g data-part="rotor"><rect x="15" y="10.2" width="30" height="2.6" rx="1.3"/></g>
    <g data-part="tail"><rect class="gap" x="7.5" y="10" width="2" height="10" rx="1"/><rect x="7.5" y="10" width="2" height="10" rx="1"/></g></g>`,
  line: `
  <g data-part="heli">
    <path d="M24 33.5 V36.5 M37 33.5 V36.5 M20 36.5 H41 M30 12 V14"/>
    <path class="s" d="${BODY}"/><path class="s lt" d="${GLASS}"/>
    <g data-part="rotor"><path d="M16 11.5 H44"/></g>
    <g data-part="tail"><path d="M8.5 11 V19"/></g></g>`,
  parts: { heli: null, rotor: "heli", tail: "heli" },
  motion: [
    { verb: "open", sfx: "rotor", part: "rotor", hinge: [30, 11.5], mode: "fold", axis: "x", fold: 0.25, hold: 520, material: "soft" },
    { verb: "spin", part: "tail", pivot: TR, turns: 4, duration: 1000, sound: "none" },
    { verb: "slide", part: "heli", by: [0, -4], hold: 450, material: "none", delay: 200 },
  ],
  pen: { 1: [82.4, 7.3] },
};
