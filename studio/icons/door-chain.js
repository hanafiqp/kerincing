import { solid, gloss } from "./kit.js";
const C = { base: "#9AA7BA", shade: "#6E7B90", light: "#EEF2F7", accent: "#FFB020", accentShade: "#D98B00" };
// A door chain, unlocked: the slide track is on the door (left), the chain hangs from the plate on the
// frame (right) with its knob at the free end. The loose chain swings and its links tick.
const TRACK = "M8.5 15 H22.5 A4.5 4.5 0 0 1 27 19.5 V20.5 A4.5 4.5 0 0 1 22.5 25 H8.5 A4.5 4.5 0 0 1 4 20.5 V19.5 A4.5 4.5 0 0 1 8.5 15 Z";
const SLOT = "M9.5 18.9 H20.5 A2.2 2.2 0 0 1 22.7 21.1 A2.2 2.2 0 0 1 20.5 23.3 H19.5 V21.1 H9.5 A1.1 1.1 0 0 1 9.5 18.9 Z";
const PLATE = "M 32.5 4 H 38.5 A 3 3 0 0 1 41.5 7 V 14 A 3 3 0 0 1 38.5 17 H 32.5 A 3 3 0 0 1 29.5 14 V 7 A 3 3 0 0 1 32.5 4 Z";
// Two face-on links (rings) on a short edge-on run, then the knob.
const LINK = (cy) => `M35.5 ${cy - 4.5} A3.2 4.5 0 1 1 35.49 ${cy - 4.5} Z M35.5 ${cy - 2} A1.1 2 0 1 0 35.51 ${cy - 2} Z`;
const KNOB = "M 35.5 31 A 6 6 0 1 1 35.49 31 Z";
export default {
  name: "door-chain", label: "Door chain", group: "Hotel room", story: "Loose chain swings, links tick", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(TRACK, C, 1.4)}
  <path d="${SLOT}" fill="${C.shade}"/>
  <circle class="dt" cx="7.3" cy="20" r="1" fill="${C.light}"/>
  <g data-part="chain">
    <rect x="34.6" y="13" width="1.8" height="20" rx=".9" fill="${C.shade}"/>
    <path d="${LINK(20.5)} ${LINK(28)}" fill="${C.shade}" fill-rule="evenodd"/>
    ${solid(KNOB, { base: C.accent, shade: C.accentShade }, 1.2)}
    <rect class="hl" x="32" y="34" width="3" height="1.6" rx=".8" fill="#fff" opacity=".4"/></g>
  ${solid(PLATE, C, 1.2)}
  <circle class="dt" cx="35.5" cy="8" r="1" fill="${C.shade}"/><circle class="dt" cx="35.5" cy="13" r="1" fill="${C.shade}"/>
  ${gloss(8, 16.4, 10)}
</svg>`,
  glyph: `
  <path d="${TRACK}"/><path class="ko" d="${SLOT}"/>
  <g data-part="chain"><rect x="34.6" y="13" width="1.8" height="20" rx=".9"/>
    <path fill-rule="evenodd" d="${LINK(20.5)} ${LINK(28)}"/><path class="gap" d="${KNOB}"/><path d="${KNOB}"/></g>
  <path class="gap" d="${PLATE}"/><path d="${PLATE}"/>`,
  line: `
  <path class="s" d="${TRACK}"/><path d="M10 20 H21"/>
  <g data-part="chain"><path d="M35.5 15 V33"/>
    <ellipse class="s" cx="35.5" cy="20.5" rx="3.2" ry="4.5"/><ellipse class="s" cx="35.5" cy="28" rx="3.2" ry="4.5"/>
    <path class="s" d="${KNOB}"/></g>
  <path class="s" d="${PLATE}"/>`,
  parts: { chain: null },
  motion: [{ verb: "ring", part: "chain", pivot: [35.5, 12], style: "swing", amp: 11, cycles: 3, tone: "tick" }],
  pen: { 0: [6.2, 6.2], 6: [8.6, 6.2] },
};
