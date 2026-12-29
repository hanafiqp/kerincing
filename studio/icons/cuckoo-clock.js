import { solid } from "./kit.js";
const C = { base: "#D9813F", shade: "#A95C24", light: "#FFF0DC", hand: "#5A2E0E" };
const ROOF = { base: "#5DAE4B", shade: "#3E8A31" };
const disc = (cx, cy, r) => `M${cx - r} ${cy} A${r} ${r} 0 1 0 ${cx + r} ${cy} A${r} ${r} 0 1 0 ${cx - r} ${cy} Z`;
// Black Forest cuckoo clock: a wooden house with a green roof, a little arched door under the gable,
// the clock face below it and a pendulum hanging under the house. The bird waits behind the door.
const ROOF_D = "M24 3.5 L43.5 18 L41 21.2 L24 8.6 L7 21.2 L4.5 18 Z";
const HOUSE = "M24 9.5 L38 20 V35 A2 2 0 0 1 36 37 H12 A2 2 0 0 1 10 35 V20 Z";
const DOOR = "M20.5 20.5 V16 A3.5 3.5 0 0 1 27.5 16 V20.5 Z";
const BIRD = "M21.6 18.2 C21.6 16.2 22.8 14.6 24.4 14.6 C25.6 14.6 26.3 15.4 26.5 16.1 L28 16.7 L26.4 17.3 C26.2 18.9 25.2 19.8 24 19.8 C22.6 19.8 21.6 19.2 21.6 18.2 Z";
const FACE = disc(24, 28.5, 5);
const BOB = disc(24, 40.5, 3.2);
export default {
  name: "cuckoo-clock", label: "Cuckoo clock", group: "Time", story: "Door flips, bird pops out: cuckoo!", color: C.base, accent: ROOF.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="pendulum"><rect x="23" y="33" width="2" height="6" fill="${C.shade}"/><path d="${BOB}" fill="${C.shade}"/></g>
  <rect class="dt" x="14" y="36" width="1.2" height="3" fill="${C.hand}"/><rect class="dt" x="12.8" y="38.6" width="3.6" height="5" rx="1.8" fill="${C.shade}"/>
  <rect class="dt" x="32.8" y="36" width="1.2" height="3" fill="${C.hand}"/><rect class="dt" x="31.6" y="38.6" width="3.6" height="5" rx="1.8" fill="${C.shade}"/>
  ${solid(HOUSE, C, 1.6)}
  <path d="${DOOR}" fill="${C.hand}" opacity=".85"/>
  <g data-part="bird"><path d="${BIRD}" fill="#FFD34D"/><circle class="dt" cx="25" cy="16.6" r=".6" fill="${C.hand}"/></g>
  <path data-part="door" d="${DOOR}" fill="${C.shade}"/>
  <path d="${FACE}" fill="${C.light}"/>
  <path d="M24 28.5 V25 M24 28.5 L26.4 29.8" fill="none" stroke="${C.hand}" stroke-width="1.8" stroke-linecap="round"/>
  ${solid(ROOF_D, ROOF, 1.4)}
  <path class="hl" d="M24 6.2 L36 15" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="1.6" stroke-linecap="round"/>
</svg>`,
  glyph: `
  <g data-part="pendulum"><rect x="23" y="33" width="2" height="6"/><path d="${BOB}"/></g>
  <path d="${HOUSE}"/>
  <path class="ko" d="${DOOR}"/>
  <g data-part="bird"><path d="${BIRD}"/></g>
  <path data-part="door" d="${DOOR}"/>
  <path class="ko" d="${FACE}"/><path d="M23.1 24.6 H24.9 V28.5 H23.1 Z"/>
  <path class="gap" d="${ROOF_D}"/><path d="${ROOF_D}"/>`,
  line: `
  <g data-part="pendulum"><path d="M24 34 V37.5"/><path class="s" d="${BOB}"/></g>
  <path class="s" d="${HOUSE}"/>
  <g data-part="bird"><path class="s lt" d="${BIRD}"/></g>
  <path data-part="door" class="s" d="${DOOR}"/>
  <path class="s lt" d="${FACE}"/><path d="M24 28.5 V25.5"/>
  <path class="s ac" d="${ROOF_D}"/>`,
  parts: { pendulum: null, bird: null, door: null },
  motion: [
    { verb: "open", part: "door", hinge: [20.5, 17], mode: "fold", axis: "x", fold: -0.7, hold: 1000, material: "leather" },
    { verb: "pop", part: "bird", scale: 1.5, beats: 2, gap: 60, tone: "none", sfx: "hoot", delay: 260 },
    { verb: "ring", part: "pendulum", pivot: [24, 34], style: "swing", amp: 14, cycles: 3, tone: "tick" },
  ],
};
