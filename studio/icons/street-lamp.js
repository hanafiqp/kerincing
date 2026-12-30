import { solid, gloss } from "./kit.js";
const C = { base: "#2E9E6A", shade: "#1F7A50", light: "#FFF4D6", glow: "#FFD84D" };
// A classic park street lamp: a lantern with a pointed cap and a glass box on a post with a wide foot.
const CAP = "M24 4 L35.4 11.6 A1 1 0 0 1 34.8 13.5 H13.2 A1 1 0 0 1 12.6 11.6 Z";
const GLASS = "M15 13.5 H33 L30.5 26 H17.5 Z";
const COLLAR = "M17 26 H31 V27.5 A2 2 0 0 1 29 29.5 H19 A2 2 0 0 1 17 27.5 Z";
const POST = "M21 29 H27 V38 H21 Z";
const FOOT = "M17.5 37 H30.5 A2 2 0 0 1 32.5 39 V41.5 A1.5 1.5 0 0 1 31 43 H17 A1.5 1.5 0 0 1 15.5 41.5 V39 A2 2 0 0 1 17.5 37 Z";
export default {
  name: "street-lamp", label: "Street lamp", group: "Maps & places", story: "Lamp flickers on and glows warm", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="rays" opacity="0" fill="none" stroke="${C.glow}" stroke-width="2.4" stroke-linecap="round">
    <path d="M10.5 19 H6.5"/><path d="M37.5 19 H41.5"/></g>
  ${solid(POST, C, 0)}
  ${solid(FOOT, C, 1.2)}
  <path d="${GLASS}" fill="${C.light}"/>
  <path data-part="glow" d="M17.5 15.5 H30.5 L28.6 24 H19.4 Z" fill="${C.glow}" opacity="0"/>
  ${solid(COLLAR, C, 0)}
  ${solid(CAP, C, 1)}
  <rect class="dt" x="22.6" y="31" width="2.8" height="5" rx="1.4" fill="${C.shade}"/>
</svg>`,
  glyph: `
  <g data-part="rays" opacity="0"><rect x="5.8" y="17.8" width="5" height="2.4" rx="1.2"/><rect x="37.2" y="17.8" width="5" height="2.4" rx="1.2"/></g>
  <path d="${POST}"/><path d="${FOOT}"/>
  <path d="${GLASS}"/><path class="ko" d="M17.6 15.6 H30.4 L28.6 24 H19.4 Z"/>
  <path data-part="glow" class="lit" d="M17.6 15.6 H30.4 L28.6 24 H19.4 Z" opacity="0"/>
  <path class="gap" d="${COLLAR}"/><path d="${COLLAR}"/>
  <path class="gap" d="${CAP}"/><path d="${CAP}"/>`,
  line: `
  <g data-part="rays" opacity="0"><path d="M10.5 19 H6.5 M37.5 19 H41.5"/></g>
  <path class="s" d="${POST}"/><path class="s" d="${FOOT}"/>
  <path class="s lt" d="${GLASS}"/>
  <path data-part="glow" class="lit" d="M17.8 15.8 H30.2 L28.5 23.8 H19.5 Z" opacity="0"/>
  <path class="s" d="${COLLAR}"/>
  <path class="s" d="${CAP}"/>`,
  parts: { rays: null, glow: null },
  motion: [{ verb: "light", glow: "glow", rays: "rays", flicker: true, hold: 700, tone: "hum" }],
  pen: { 2: "M31.2 40 L16.8 40", 5: "M29.7 27.75 L18.3 27.75", 6: [2.6, 6.2] },
};
