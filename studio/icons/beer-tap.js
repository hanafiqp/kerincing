import { solid, gloss } from "./kit.js";
const C = { base: "#F5A623", shade: "#C77D0A", light: "#FFF1CF", handle: "#E8483B", handleShade: "#B92E23", glass: "#FFF6E0", glassShade: "#E6D3A8", beer: "#FFB833" };
// Bar tap: a tower on the counter, a spout arm, a tall handle on top that is pulled forward,
// and a pint glass under the nozzle that fills.
const TOWER = "M8 14 A3 3 0 0 1 11 11 H15 A3 3 0 0 1 18 14 V40 H8 Z";
const ARM = "M17 13 H29 A2 2 0 0 1 31 15 V21 A1.5 1.5 0 0 1 29.5 22.5 H26.5 A1.5 1.5 0 0 1 25 21 V18.5 H17 Z";
const HANDLE = "M25 13.5 L24.2 5.5 A3 3 0 0 1 27.2 2.5 H28.8 A3 3 0 0 1 31.8 5.5 L31 13.5 Z";
const TRAY = "M5 40 H43 A2 2 0 0 1 43 44 H5 A2 2 0 0 1 5 40 Z";
const GLASS = "M21.5 26 H34.5 L33.2 38.2 A2 2 0 0 1 31.2 40 H24.8 A2 2 0 0 1 22.8 38.2 Z";
const BEER = "M22.2 30.5 H33.8 L33.2 38.2 A2 2 0 0 1 31.2 40 H24.8 A2 2 0 0 1 22.8 38.2 Z";
export default {
  name: "beer-tap", label: "Beer tap", group: "Restaurant & bar", story: "Handle pulls, beer fills the glass", color: C.base, accent: "#f2b33d",
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(TRAY, C, 1.4)}
  ${solid(TOWER, C, 0)}
  <rect class="dt" x="10" y="16" width="1.6" height="20" rx=".8" fill="#fff" opacity=".35"/>
  ${solid(GLASS, { base: C.glass, shade: C.glassShade }, 1)}
  <path data-part="beer" d="${BEER}" fill="${C.beer}"/>
  <path data-part="stream" d="M28 23.5 V31" fill="none" stroke="${C.beer}" stroke-width="2.4" stroke-linecap="round" opacity="0"/>
  ${solid(ARM, C, 1.2)}
  <g data-part="handle">${solid(HANDLE, { base: C.handle, shade: C.handleShade }, 1)}
    <rect class="dt" x="26" y="5.5" width="1.6" height="5" rx=".8" fill="#fff" opacity=".4"/></g>
</svg>`,
  glyph: `
  <path d="${TRAY}"/>
  <path class="gap" d="${TOWER}"/><path d="${TOWER}"/>
  <path class="gap" d="${GLASS}"/><path d="${GLASS}"/><path class="ko" d="M23.8 28.3 H32.2 L31.3 37.7 H24.7 Z"/>
  <path data-part="beer" d="M23.9 31.5 H32.1 L31.3 37.7 H24.7 Z"/>
  <rect data-part="stream" x="26.8" y="23.5" width="2.4" height="7.5" rx="1.2" opacity="0"/>
  <path class="gap" d="${ARM}"/><path d="${ARM}"/>
  <g data-part="handle"><path class="gap" d="${HANDLE}"/><path d="${HANDLE}"/></g>`,
  line: `
  <path class="s" d="${TRAY}"/>
  <path class="s" d="${TOWER}"/>
  <path class="s lt" d="${GLASS}"/>
  <path data-part="beer" class="s" d="${BEER}"/>
  <path data-part="stream" class="liq" d="M28 23.5 V31" opacity="0"/>
  <path class="s" d="${ARM}"/>
  <g data-part="handle"><path class="s" d="${HANDLE}"/></g>`,
  parts: { beer: null, stream: null, handle: null },
  motion: [{ verb: "pour", part: "handle", pivot: [28, 13.5], angle: 28, hold: 900, stream: "stream", fill: "beer" }],
  pen: { 0: "M43.69 42 L4.31 42", 1: [20.6, 5.8], 5: "M18.3 15.75 L28 15.75 L28 21.2" },
};
