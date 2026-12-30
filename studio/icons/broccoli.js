import { solid } from "./kit.js";
const C = { base: "#4CBF56", shade: "#2F9A3B", light: "#D6F5D2", stalk: "#A6DE7E", stalkShade: "#7DBF52" };
// A bushy floret cloud on a thick pale stalk; the stalk tucks behind the head.
const HEAD = "M10.5 28 A5.2 5.2 0 0 1 7.2 18.8 A6.2 6.2 0 0 1 14 9.6 A7.2 7.2 0 0 1 24 5 A7.2 7.2 0 0 1 34 9.6 A6.2 6.2 0 0 1 40.8 18.8 A5.2 5.2 0 0 1 37.5 28 Q24 31 10.5 28 Z";
const STALK = "M18.5 26 H29.5 L31 40.5 A3.2 3.2 0 0 1 27.8 44 H20.2 A3.2 3.2 0 0 1 17 40.5 Z";
// Floret bumps, placed off-centre so they read as texture, not a face.
const FLORETS = "M11.5 23.5 A4.5 4.5 0 0 1 18 20.5 M26.5 12.5 A4.5 4.5 0 0 1 33 14.5 M24 25 A4 4 0 0 1 30 22.5";
const FLORET_LINE = "M11.5 23.5 A4.5 4.5 0 0 1 18 20.5 M27 13 A4.5 4.5 0 0 1 33.5 15";
export default {
  name: "broccoli", label: "Broccoli", group: "Fruits & vegetables", story: "Broccoli shakes its bushy head", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="plant">
    ${solid(STALK, { base: C.stalk, shade: C.stalkShade }, 1.2)}
    <path class="dt" d="M22 32 V40 M26 32 V40" fill="none" stroke="${C.stalkShade}" stroke-width="1.4" stroke-linecap="round"/>
    <g data-part="head">${solid(HEAD, C, 1.6)}
      <path class="dt" d="${FLORETS}" fill="none" stroke="${C.shade}" stroke-width="1.8" stroke-linecap="round"/>
      <path class="hl" d="M10.5 19 A5 5 0 0 1 15 13" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width="2" stroke-linecap="round"/></g></g>
</svg>`,
  glyph: `
  <g data-part="plant"><path d="${STALK}"/>
    <g data-part="head"><path class="gap" d="${HEAD}"/><path d="${HEAD}"/></g></g>`,
  line: `
  <g data-part="plant"><path class="s lt" d="${STALK}"/>
    <g data-part="head"><path class="s" d="${HEAD}"/><path d="${FLORET_LINE}"/></g></g>`,
  parts: { plant: null, head: "plant" },
  motion: [{ verb: "ring", sfx: "rustle", part: "plant", pivot: [24, 44], amp: 6, cycles: 3, tone: "none", lag: { part: "head", pivot: [24, 28], amp: 11 } }],
  pen: { 1: [41.6, 7.3] },
};
