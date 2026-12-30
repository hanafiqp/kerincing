import { solid, gloss } from "./kit.js";
const C = { base: "#FFB020", shade: "#D98B00", light: "#FFF0C7", tyre: "#3A3F4B", arm: "#4A5060", spark: "#BFE7FF" };
// Side view, facing right: one long car with a rounded nose, a window band, small bogie wheels,
// and a pantograph on the roof that touches the overhead wire.
const BODY = "M8 15 H38 A6 6 0 0 1 44 21 V33 A2 2 0 0 1 42 35 H6 A2 2 0 0 1 4 33 V19 A4 4 0 0 1 8 15 Z";
const BAND = "M10 18.5 H38.5 A2 2 0 0 1 40.5 20.5 V24 A2 2 0 0 1 38.5 26 H10 A2 2 0 0 1 8 24 V20.5 A2 2 0 0 1 10 18.5 Z";
const PANTO = "M20 15 L26 10.5 L21 7";
const WB = [13, 36], WF = [35, 36];
export default {
  name: "tram", label: "Tram", group: "Vehicles", story: "Pantograph sparks, wheels clatter off", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <path d="${PANTO}" fill="none" stroke="${C.arm}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
  <rect x="16" y="5.4" width="10" height="2.4" rx="1.2" fill="${C.arm}"/>
  <circle data-part="spark" cx="21" cy="4.6" r="2.8" fill="${C.spark}" opacity="0"/>
  ${solid(BODY, C, 1.5)}
  <path d="${BAND}" fill="${C.light}"/>
  <rect class="dt" x="17" y="18.5" width="1.6" height="7.5" fill="${C.base}"/><rect class="dt" x="28" y="18.5" width="1.6" height="7.5" fill="${C.base}"/>
  <rect class="dt" x="4" y="29" width="40" height="1.8" fill="${C.shade}"/>
  <rect class="dt" x="41.2" y="28.6" width="2.4" height="2.6" rx="1" fill="#FFE6A3"/>
  ${gloss(10, 16.4, 12)}
  <g data-part="wheelB"><circle cx="13" cy="36" r="3.6" fill="${C.tyre}"/><circle cx="13" cy="34.2" r="1" fill="${C.light}"/></g>
  <g data-part="wheelF"><circle cx="35" cy="36" r="3.6" fill="${C.tyre}"/><circle cx="35" cy="34.2" r="1" fill="${C.light}"/></g>
</svg>`,
  glyph: `
  <path d="M19.2 14.5 L24 10.9 L20 8 L22 6.6 L28 10.6 L21 15.9 Z"/>
  <rect x="16" y="5" width="10" height="2.6" rx="1.3"/>
  <circle data-part="spark" class="lit" cx="21" cy="3.6" r="2" opacity="0"/>
  <path class="gap" d="${BODY}"/><path d="${BODY}"/><path class="ko" d="${BAND}"/>
  <rect class="dt" x="17" y="18.5" width="1.6" height="7.5"/><rect class="dt" x="28" y="18.5" width="1.6" height="7.5"/>
  <g data-part="wheelB"><circle class="gap" cx="13" cy="36" r="3.6"/><circle cx="13" cy="36" r="3.6"/><circle class="ko" cx="13" cy="35" r="1.2"/></g>
  <g data-part="wheelF"><circle class="gap" cx="35" cy="36" r="3.6"/><circle cx="35" cy="36" r="3.6"/><circle class="ko" cx="35" cy="35" r="1.2"/></g>`,
  line: `
  <path d="${PANTO} M16.5 6.5 H25.5"/>
  <circle data-part="spark" class="lit" cx="21" cy="4" r="2.6" opacity="0"/>
  <path class="s" d="${BODY}"/><path class="s lt" d="${BAND}"/>
  <g data-part="wheelB"><circle class="s" cx="13" cy="36" r="3.2"/></g>
  <g data-part="wheelF"><circle class="s" cx="35" cy="36" r="3.2"/></g>`,
  parts: { spark: null, wheelB: null, wheelF: null },
  motion: [
    { verb: "light", glow: "spark", flicker: true, hold: 200, tone: "none" },
    { verb: "spin", sfx: "tram-bell", part: "wheelB", pivot: WB, turns: 2, duration: 1000, sound: "none", delay: 150 },
    { verb: "spin", part: "wheelF", pivot: WF, turns: 2, duration: 1000, sound: "none", delay: 150 },
  ],
  pen: { 2: [23.6, 7.4], 3: "M9.3 22.25 L39.2 22.25" },
};
