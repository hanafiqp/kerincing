const C = { base: "#12B886", shade: "#0B8A64", light: "#C3F5E3", towel: "#FFC94D", towelShade: "#E0A21E" };
// Coat hanger with a towel folded over its bar. The hook curls over the rail.
const HOOK_L = "M24 16 V10.7 A3.2 3.2 0 1 0 20.8 7.5";
const HOOK_G = "M24 11.9 A4.4 4.4 0 1 0 19.6 7.5 A1.2 1.2 0 0 0 22 7.5 A2 2 0 1 1 24 9.5 Z M22.8 10 H25.2 V17 H22.8 Z";
const FRAME = "M24 15.5 L42.4 25.2 A2.6 2.6 0 0 1 41.2 30 H6.8 A2.6 2.6 0 0 1 5.6 25.2 Z M24 20.4 L15 26.3 H33 Z";
const TOWEL = "M20.5 25 H27.5 A2.5 2.5 0 0 1 30 27.5 V37.5 A2.5 2.5 0 0 1 27.5 40 H20.5 A2.5 2.5 0 0 1 18 37.5 V27.5 A2.5 2.5 0 0 1 20.5 25 Z";
const BACK = "M20.5 25 H27.5 A2.5 2.5 0 0 1 30 27.5 V41.5 A2.5 2.5 0 0 1 27.5 44 H20.5 A2.5 2.5 0 0 1 18 41.5 V27.5 A2.5 2.5 0 0 1 20.5 25 Z";
export default {
  name: "hanger", label: "Hanger", group: "Housekeeping", story: "Hanger swings, towel sways behind", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="hanger">
    <path d="${HOOK_L}" fill="none" stroke="${C.shade}" stroke-width="2.4" stroke-linecap="round"/>
    <path class="sh" d="${FRAME}" fill="${C.shade}" fill-rule="evenodd" transform="translate(0 1.4)"/>
    <path d="${FRAME}" fill="${C.base}" fill-rule="evenodd"/>
    <g data-part="towel">
      <path d="${BACK}" fill="${C.towelShade}"/>
      <path d="${TOWEL}" fill="${C.towel}"/>
      <rect class="dt" x="18" y="33.5" width="12" height="1.8" fill="#fff" opacity=".7"/>
      <rect class="dt" x="18" y="36.5" width="12" height="1.2" fill="#fff" opacity=".5"/></g></g>
</svg>`,
  glyph: `
  <g data-part="hanger">
    <path d="${HOOK_G}"/><path d="${FRAME}" fill-rule="evenodd"/>
    <g data-part="towel"><path class="gap" d="${BACK}"/><path d="${BACK}"/>
      <path class="gap" d="${TOWEL}"/><path d="${TOWEL}"/><rect class="ko dt" x="18" y="33.5" width="12" height="1.8"/></g></g>`,
  line: `
  <g data-part="hanger">
    <path d="${HOOK_L}"/><path class="s" d="${FRAME.slice(0, FRAME.indexOf(" M24 20.4"))}"/>
    <g data-part="towel"><path class="s" d="${BACK}"/><path class="s lt" d="${TOWEL}"/></g></g>`,
  parts: { hanger: null, towel: "hanger" },
  motion: [{ verb: "ring", part: "hanger", pivot: [24, 5], style: "swing", amp: 10, cycles: 3, tone: "none", sfx: "swoosh", lag: { part: "towel", pivot: [24, 27], amp: 8 } }],
  pen: { 1: [7.4, 6.5], 2: [28.4, 5.6] },
};
