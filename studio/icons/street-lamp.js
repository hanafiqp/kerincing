import { solid, gloss } from "./kit.js";
const C = { base: "#2E9E6A", shade: "#1F7A50", light: "#FFF4D6", glow: "#FFD84D" };
// A classic park street lamp: a lantern with a pointed cap and a glass box on a post with a wide foot.
const CAP = "M24 4.5 L33.4 11.2 A1 1 0 0 1 32.8 13 H15.2 A1 1 0 0 1 14.6 11.2 Z";
const GLASS = "M16.5 13 H31.5 L29.5 24 H18.5 Z";
const COLLAR = "M18 24 H30 V25.5 A2 2 0 0 1 28 27.5 H20 A2 2 0 0 1 18 25.5 Z";
const POST = "M21.5 27 H26.5 V38 H21.5 Z";
const FOOT = "M18.5 37 H29.5 A2 2 0 0 1 31.5 39 V41.5 A1.5 1.5 0 0 1 30 43 H18 A1.5 1.5 0 0 1 16.5 41.5 V39 A2 2 0 0 1 18.5 37 Z";
export default {
  name: "street-lamp", label: "Street lamp", group: "Maps & places", story: "Lamp flickers on and glows warm", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="rays" opacity="0" fill="none" stroke="${C.glow}" stroke-width="2.4" stroke-linecap="round">
    <path d="M12 18.5 H7.5"/><path d="M36 18.5 H40.5"/></g>
  ${solid(POST, C, 0)}
  ${solid(FOOT, C, 1.2)}
  <path d="${GLASS}" fill="${C.light}"/>
  <path data-part="glow" d="M18.5 15 H29.5 L28 22.5 H20 Z" fill="${C.glow}" opacity="0"/>
  ${solid(COLLAR, C, 0)}
  ${solid(CAP, C, 1)}
  <rect class="dt" x="22.6" y="30" width="2.8" height="5.5" rx="1.4" fill="${C.shade}"/>
</svg>`,
  glyph: `
  <g data-part="rays" opacity="0"><rect x="7.3" y="17.3" width="5" height="2.4" rx="1.2"/><rect x="35.7" y="17.3" width="5" height="2.4" rx="1.2"/></g>
  <path d="${POST}"/><path d="${FOOT}"/>
  <path d="${GLASS}"/><path class="ko" d="M18.8 15 H29.2 L27.9 22.2 H20.1 Z"/>
  <path data-part="glow" class="lit" d="M18.8 15 H29.2 L27.9 22.2 H20.1 Z" opacity="0"/>
  <path class="gap" d="${COLLAR}"/><path d="${COLLAR}"/>
  <path class="gap" d="${CAP}"/><path d="${CAP}"/>`,
  line: `
  <g data-part="rays" opacity="0"><path d="M12 18.5 H8 M36 18.5 H40"/></g>
  <path class="s" d="${POST}"/><path class="s" d="${FOOT}"/>
  <path class="s lt" d="${GLASS}"/>
  <path data-part="glow" class="lit" d="M19 15.2 H29 L27.8 22 H20.2 Z" opacity="0"/>
  <path class="s" d="${COLLAR}"/>
  <path class="s" d="${CAP}"/>`,
  parts: { rays: null, glow: null },
  motion: [{ verb: "light", glow: "glow", rays: "rays", flicker: true, hold: 700, tone: "hum" }],
};
