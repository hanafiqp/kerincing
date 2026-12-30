import { solid } from "./kit.js";
const C = { base: "#7C5CFF", shade: "#5A3BD9", light: "#E5DEFF" };
const PAINT = { base: "#FF9F1C", shade: "#D97C00" };
// Paint roller: a paint-soaked roller with a bent wire frame down to the grip.
// It rolls up the wall and leaves a stripe of paint behind it.
const ROLLER = "M8.5 13 H30.5 A4.5 4.5 0 0 1 35 17.5 V21.5 A4.5 4.5 0 0 1 30.5 26 H8.5 A4.5 4.5 0 0 1 4 21.5 V17.5 A4.5 4.5 0 0 1 8.5 13 Z";
const FRAME = "M35 19.5 H41 V30 H24.5 V33";
const FRAME_FILL = "M34 18.3 H42.2 V31.2 H25.7 V34 H23.3 V28.8 H39.8 V20.7 H34 Z";
const GRIP = "M22.5 32 H26.5 A3.5 3.5 0 0 1 30 35.5 V40.5 A3.5 3.5 0 0 1 26.5 44 H22.5 A3.5 3.5 0 0 1 19 40.5 V35.5 A3.5 3.5 0 0 1 22.5 32 Z";
const STRIPE = "M9 5 H30 A3 3 0 0 1 33 8 V23 A3 3 0 0 1 30 26 H9 A3 3 0 0 1 6 23 V8 A3 3 0 0 1 9 5 Z";
export default {
  name: "paint-roller", label: "Paint roller", group: "Tools", story: "Roller rolls up, leaves wet paint", color: C.base, accent: PAINT.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <path data-part="paint" d="${STRIPE}" fill="${PAINT.base}" opacity="0"/>
  <g data-part="roller"><path d="${FRAME_FILL}" fill="#8A93A8"/>
    ${solid(GRIP, C, 1.2)}
    ${solid(ROLLER, PAINT, 1.4)}<rect class="dt" x="10" y="15" width="20" height="1.4" rx=".7" fill="#fff" opacity=".4"/></g>
</svg>`,
  glyph: `
  <path data-part="paint" d="${STRIPE}" opacity="0"/>
  <g data-part="roller"><path class="gap" d="${FRAME_FILL}"/><path class="gap" d="${GRIP}"/><path d="${FRAME_FILL}"/><path d="${GRIP}"/>
    <path class="gap" d="${ROLLER}"/><path d="${ROLLER}"/></g>`,
  line: `
  <path data-part="paint" class="s ac" d="${STRIPE}" opacity="0"/>
  <g data-part="roller"><path d="${FRAME}"/><path class="s" d="${GRIP}"/>
    <path class="s ac" d="${ROLLER}"/></g>`,
  parts: { paint: null, roller: null },
  motion: [
    // Rolls 10 units up the wall in 300 ms, a wet squish as it starts; the stripe shows behind it.
    { verb: "slide", part: "roller", by: [0, -10], material: "none", hold: 300, sfx: "squish" },
    { verb: "light", glow: "paint", delay: 120, hold: 500, tone: "none" },
  ],
  pen: { 3: [14.6, 6] },
};
