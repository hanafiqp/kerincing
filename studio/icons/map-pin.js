import { solid, gloss } from "./kit.js";
const C = { base: "#F04A50", shade: "#C02E36", light: "#FFE3E3", spot: "#FFB547", spotShade: "#E08F1A" };
// A fat map pin standing on its spot: a round head with a cream hole, tapering to a point.
const PIN = "M24 41 C19.5 35.5 12 28 12 18 A12 12 0 0 1 36 18 C36 28 28.5 35.5 24 41 Z";
const SPOT = "M13.5 41 A10.5 3 0 1 0 34.5 41 A10.5 3 0 1 0 13.5 41 Z";
export default {
  name: "map-pin", label: "Map pin", group: "Maps & places", story: "Pin hops up and drops on its spot", color: C.base, accent: C.spot,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="spot"><path d="${SPOT}" fill="${C.spot}"/></g>
  <g data-part="pin">${solid(PIN, C, 1.4)}
    <circle cx="24" cy="18" r="5" fill="${C.light}"/>
    <path class="hl" d="M16.5 17 A7.5 7.5 0 0 1 21 10.6" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="2" stroke-linecap="round"/></g>
</svg>`,
  glyph: `
  <g data-part="spot"><path d="${SPOT}"/></g>
  <g data-part="pin"><path class="gap" d="${PIN}"/><path d="${PIN}"/><circle class="ko" cx="24" cy="18" r="5"/></g>`,
  line: `
  <g data-part="spot"><path class="s ac" d="${SPOT}"/></g>
  <g data-part="pin"><path class="s" d="${PIN}"/><circle class="s lt" cx="24" cy="18" r="5"/></g>`,
  parts: { spot: null, pin: null },
  motion: [
    { verb: "slide", part: "pin", by: [0, -5], hold: 90, material: "none", sfx: "boing" },
    { verb: "pop", part: "spot", scale: 1.3, delay: 520, tone: "none" },
  ],
  pen: { 0: "M14.8 40.96 L33.2 40.96", 1: [55.4, 6.5] },
};
