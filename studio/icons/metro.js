import { solid, gloss } from "./kit.js";
const C = { base: "#22B8CF", shade: "#138A9C", light: "#D6F6FB", tyre: "#3A3F4B", lamp: "#FFF3C4", glow: "#FFD23F" };
// Front view of a metro train: round-shouldered cab, big windscreen, two headlights, bogies below.
const BODY = "M17 5 H31 A9 9 0 0 1 40 14 V35 A3 3 0 0 1 37 38 H11 A3 3 0 0 1 8 35 V14 A9 9 0 0 1 17 5 Z";
const SCREEN = "M15.5 10 H32.5 A3 3 0 0 1 35.5 13 V20 A2 2 0 0 1 33.5 22 H14.5 A2 2 0 0 1 12.5 20 V13 A3 3 0 0 1 15.5 10 Z";
export default {
  name: "metro", label: "Metro", group: "Vehicles", story: "Headlights flash, metro rushes in", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="train">
    <rect x="12" y="37" width="7" height="6" rx="1.6" fill="${C.tyre}"/><rect x="29" y="37" width="7" height="6" rx="1.6" fill="${C.tyre}"/>
    ${solid(BODY, C, 1.5)}
    <path d="${SCREEN}" fill="${C.light}"/>
    ${gloss(15.5, 12.5, 6)}
    <rect class="dt" x="18" y="25" width="12" height="2.4" rx="1.2" fill="${C.shade}"/>
    <rect class="dt" x="8" y="31.5" width="32" height="1.8" fill="${C.shade}"/>
    <circle cx="15" cy="28" r="2.6" fill="${C.lamp}"/><circle cx="33" cy="28" r="2.6" fill="${C.lamp}"/>
    <g data-part="lamps" opacity="0"><circle cx="15" cy="28" r="2.6" fill="${C.glow}"/><circle cx="33" cy="28" r="2.6" fill="${C.glow}"/></g></g>
</svg>`,
  glyph: `
  <g data-part="train">
    <rect x="12" y="37" width="7" height="6" rx="1.6"/><rect x="29" y="37" width="7" height="6" rx="1.6"/>
    <path class="gap" d="${BODY}"/><path d="${BODY}"/><path class="ko" d="${SCREEN}"/>
    <rect class="ko dt" x="18" y="25" width="12" height="2.4" rx="1.2"/>
    <circle class="ko" cx="15" cy="28" r="2.6"/><circle class="ko" cx="33" cy="28" r="2.6"/>
    <g data-part="lamps" opacity="0"><circle cx="15" cy="28" r="1.4"/><circle cx="33" cy="28" r="1.4"/></g></g>`,
  line: `
  <g data-part="train">
    <rect class="s" x="12" y="36" width="7" height="6.5" rx="2"/><rect class="s" x="29" y="36" width="7" height="6.5" rx="2"/>
    <path class="s" d="${BODY}"/><path class="s lt" d="${SCREEN}"/>
    <circle class="s lt" cx="15" cy="28.5" r="2.4"/><circle class="s lt" cx="33" cy="28.5" r="2.4"/>
    <g data-part="lamps" opacity="0"><circle class="lit" cx="15" cy="28.5" r="2.4"/><circle class="lit" cx="33" cy="28.5" r="2.4"/></g></g>`,
  parts: { train: null, lamps: "train" },
  motion: [
    { verb: "pop", sfx: "train", part: "train", scale: 1.1, origin: "50% 100%", tone: "none" },
    { verb: "light", glow: "lamps", blink: 2, hold: 260, tone: "none" },
  ],
  pen: { 2: [29.6, 7.4] },
};
