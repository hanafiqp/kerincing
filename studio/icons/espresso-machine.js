import { solid, gloss } from "./kit.js";
const C = { base: "#EE7D3B", shade: "#C55F22", light: "#FFE6D3", metal: "#DDE2EA", metalShade: "#AEB6C2", glass: "#FFF8EC", coffee: "#8B4A2B", glow: "#FFD54A" };
// Front view: a boxy machine with a work bay. The group head hangs from the bay's ceiling,
// a glass cup stands on the tray, a gauge and a brew button sit on top.
const BODY = "M11 5 H37 A4 4 0 0 1 41 9 V39 A4 4 0 0 1 37 43 H11 A4 4 0 0 1 7 39 V9 A4 4 0 0 1 11 5 Z M14.5 18 A2.5 2.5 0 0 0 12 20.5 V38 H36 V20.5 A2.5 2.5 0 0 0 33.5 18 Z";
const BAY = "M14.5 18 H33.5 A2.5 2.5 0 0 1 36 20.5 V38 H12 V20.5 A2.5 2.5 0 0 1 14.5 18 Z";
const HEAD = "M17 18 H31 V21.5 A2 2 0 0 1 29 23.5 H19 A2 2 0 0 1 17 21.5 Z";
const CUP = "M17.5 30 H30.5 V34 A4 4 0 0 1 26.5 38 H21.5 A4 4 0 0 1 17.5 34 Z";
const COFFEE = "M17.5 33 H30.5 V34 A4 4 0 0 1 26.5 38 H21.5 A4 4 0 0 1 17.5 34 Z";
export default {
  name: "espresso-machine", label: "Espresso machine", group: "Hotel room", story: "Button pressed, espresso pours into the cup", color: C.base, accent: "#9a6440",
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <path d="${BAY}" fill="${C.metal}"/>
  <rect class="dt" x="12" y="36" width="24" height="2" fill="${C.metalShade}"/>
  ${solid(BODY, C, 1.4).replace(/<path /g, '<path fill-rule="evenodd" ')}
  ${gloss(11, 7.6, 12)}
  <circle cx="15.5" cy="12" r="3.6" fill="${C.light}"/><rect class="dt" x="15" y="9.6" width="1.2" height="2.8" rx=".6" fill="${C.shade}" transform="rotate(35 15.5 12)"/>
  <g data-part="button"><circle cx="32.5" cy="12" r="3.2" fill="${C.light}"/>
    <circle data-part="glow" cx="32.5" cy="12" r="3.2" fill="${C.glow}" opacity="0"/></g>
  <g data-part="head"><path d="${HEAD}" fill="${C.metalShade}"/><rect class="dt" x="31" y="19.3" width="5" height="2" rx="1" fill="${C.coffee}"/></g>
  <rect data-part="stream" x="23" y="23.5" width="2" height="7" rx="1" fill="${C.coffee}" opacity="0"/>
  <path d="${CUP}" fill="${C.glass}" opacity=".95"/>
  <path class="dt" d="M30.5 31 H31.5 A2.2 2.2 0 0 1 31.5 35.4 H30" fill="none" stroke="${C.glass}" stroke-width="1.8"/>
  <path data-part="coffee" d="${COFFEE}" fill="${C.coffee}"/>
</svg>`,
  glyph: `
  <path fill-rule="evenodd" d="${BODY}"/>
  <circle class="ko" cx="15.5" cy="12" r="3.6"/>
  <g data-part="button"><circle class="ko" cx="32.5" cy="12" r="3.2"/><circle data-part="glow" cx="32.5" cy="12" r="1.6" opacity="0"/></g>
  <g data-part="head"><path d="${HEAD}"/></g>
  <rect data-part="stream" x="23" y="23.5" width="2" height="7" rx="1" opacity="0"/>
  <path d="${CUP}"/><path class="ko" d="M19 31.5 H29 V33.5 A3 3 0 0 1 26 36.5 H22 A3 3 0 0 1 19 33.5 Z"/>
  <path data-part="coffee" d="M19 33 H29 V33.5 A3 3 0 0 1 26 36.5 H22 A3 3 0 0 1 19 33.5 Z"/>`,
  line: `
  <path class="s" fill-rule="evenodd" d="${BODY}"/>
  <path class="s" d="${BAY}"/>
  <circle class="s lt" cx="15.5" cy="12" r="3.6"/>
  <g data-part="button"><circle class="s lt" cx="32.5" cy="12" r="3.2"/><circle data-part="glow" class="lit" cx="32.5" cy="12" r="2.2" opacity="0"/></g>
  <g data-part="head"><path class="s lt" d="${HEAD}"/></g>
  <path data-part="stream" class="liq" d="M24 24.5 V29" opacity="0"/>
  <path class="s lt" d="${CUP}"/>
  <path data-part="coffee" class="s" d="${COFFEE}"/>`,
  parts: { button: null, glow: "button", head: null, stream: null, coffee: null },
  motion: [
    { verb: "press", part: "button", depth: 1.2, glow: "glow" },
    { verb: "pour", part: "head", pivot: [24, 18], angle: 0, stream: "stream", fill: "coffee", hold: 700, delay: 180, sfx: "water" },
  ],
  pen: { 5: "M18.3 20.75 L29.7 20.75", 7: [5.6, 5.6], 8: "M29.2 35.3 L18.8 35.3" },
};
