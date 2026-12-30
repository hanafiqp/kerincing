import { solid } from "./kit.js";
const C = { base: "#D9813F", shade: "#A95C24", light: "#FFF0DC", hand: "#5A2E0E" };
const ROOF = { base: "#5DAE4B", shade: "#3E8A31" };
const disc = (cx, cy, r) => `M${cx - r} ${cy} A${r} ${r} 0 1 0 ${cx + r} ${cy} A${r} ${r} 0 1 0 ${cx - r} ${cy} Z`;
// Black Forest cuckoo clock: a wooden house with a green roof, a little arched door under the gable,
// the clock face below it and a pendulum hanging under the house. The bird waits behind the door.
const ROOF_D = "M24 3.5 L43.5 18 L41 21.2 L24 8.6 L7 21.2 L4.5 18 Z";
const HOUSE = "M24 9.5 L38 20 V35 A2 2 0 0 1 36 37 H12 A2 2 0 0 1 10 35 V20 Z";
const DOOR = "M19.5 21 V16.5 A4.75 4.75 0 0 1 29 16.5 V21 Z";
const BIRD = "M20.8 18 C20.8 15.3 22.4 13.6 24.4 13.6 C26 13.6 26.9 14.6 27.2 15.6 L28.8 16.3 L27.1 17.1 C26.8 19.1 25.6 20.4 24 20.4 C22 20.4 20.8 19.4 20.8 18 Z";
const FACE = disc(24, 29, 5);
const BOB = disc(24, 40.5, 3.2);
export default {
  name: "cuckoo-clock", label: "Cuckoo clock", group: "Time", story: "Door flips, bird pops out: cuckoo!", color: C.base, accent: ROOF.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="pendulum"><rect x="23" y="33" width="2" height="6" fill="${C.shade}"/><path d="${BOB}" fill="${C.shade}"/></g>
  <rect class="dt" x="14" y="36" width="1.2" height="3" fill="${C.hand}"/><rect class="dt" x="12.8" y="38.6" width="3.6" height="5" rx="1.8" fill="${C.shade}"/>
  <rect class="dt" x="32.8" y="36" width="1.2" height="3" fill="${C.hand}"/><rect class="dt" x="31.6" y="38.6" width="3.6" height="5" rx="1.8" fill="${C.shade}"/>
  ${solid(HOUSE, C, 1.6)}
  <path d="${DOOR}" fill="${C.hand}" opacity=".85"/>
  <g data-part="bird"><path d="${BIRD}" fill="#FFD34D"/><circle class="dt" cx="25" cy="16" r=".7" fill="${C.hand}"/></g>
  <path data-part="door" d="${DOOR}" fill="${C.shade}"/>
  <path d="${FACE}" fill="${C.light}"/>
  <path d="M24 29 V25.5 M24 29 L26.4 30.3" fill="none" stroke="${C.hand}" stroke-width="1.8" stroke-linecap="round"/>
  ${solid(ROOF_D, ROOF, 1.4)}
  <path class="hl" d="M24 6.2 L36 15" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="1.6" stroke-linecap="round"/>
</svg>`,
  glyph: `
  <g data-part="pendulum"><rect x="23" y="33" width="2" height="6"/><path d="${BOB}"/></g>
  <path d="${HOUSE}"/>
  <path class="ko" d="${DOOR}"/>
  <g data-part="bird"><path d="${BIRD}"/></g>
  <path data-part="door" d="${DOOR}"/>
  <path class="ko" d="${FACE}"/><path d="M23.1 25.1 H24.9 V29 H23.1 Z"/>
  <path class="gap" d="${ROOF_D}"/><path d="${ROOF_D}"/>`,
  line: `
  <g data-part="pendulum"><path d="M24 34 V37.5"/><path class="s" d="${BOB}"/></g>
  <path class="s" d="${HOUSE}"/>
  <g data-part="bird"><path class="s lt" d="${BIRD}"/></g>
  <path data-part="door" class="s" d="${DOOR}"/>
  <path class="s lt" d="${FACE}"/><path d="M24 29 V26"/>
  <path class="s ac" d="${ROOF_D}"/>`,
  parts: { pendulum: null, bird: null, door: null },
  motion: [
    { verb: "open", part: "door", hinge: [19.5, 17], mode: "fold", axis: "x", fold: -0.7, hold: 1000, material: "leather" },
    { verb: "pop", part: "bird", scale: 1.6, beats: 2, gap: 60, tone: "none", sfx: "hoot", delay: 260 },
    { verb: "ring", part: "pendulum", pivot: [24, 34], style: "swing", amp: 14, cycles: 3, tone: "tick" },
  ],
  pen: { 2: [23, 6.8], 7: "M6.75 18.85 L24 6.05 L41.25 18.85" },
};
