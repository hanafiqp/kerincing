import { solid, gloss } from "./kit.js";
const C = { base: "#D9456E", shade: "#A82D52", light: "#F8CCD8", gold: "#F4C752" };
const P = { base: "#FBF6EC", shade: "#DCD3C1" };
// Spine on the left; the cover hinges there and opens to the left.
const COVER = "M14 5 H33 A3.5 3.5 0 0 1 36.5 8.5 V39.5 A3.5 3.5 0 0 1 33 43 H15 A3 3 0 0 1 12 40 V8 A3 3 0 0 1 15 5 Z";
const PAGE = "M15.5 5.5 H33 A3 3 0 0 1 36 8.5 V39.5 A3 3 0 0 1 33 42.5 H15.5 A3 3 0 0 1 12.5 39.5 V8.5 A3 3 0 0 1 15.5 5.5 Z";
export default {
  name: "passport", label: "Passport", group: "Front desk", story: "Cover opens to the photo page", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(PAGE, P)}
  <rect x="16" y="10" width="7.5" height="9.5" rx="1.2" fill="${C.light}"/>
  <rect class="dt" x="26" y="11" width="7" height="2" rx="1" fill="${C.light}"/>
  <rect class="dt" x="26" y="15" width="5" height="2" rx="1" fill="${C.light}"/>
  <rect class="dt" x="16" y="24" width="17" height="2" rx="1" fill="${C.light}"/>
  <rect class="dt" x="16" y="28" width="13" height="2" rx="1" fill="${C.light}"/>
  <rect class="dt" x="16" y="35" width="17" height="1.8" rx=".9" fill="${P.shade}"/>
  <rect class="dt" x="16" y="38.2" width="17" height="1.8" rx=".9" fill="${P.shade}"/>
  <g data-part="cover">${solid(COVER, C)}
    <circle cx="24.25" cy="19" r="6" fill="${C.gold}"/>
    <g class="dt" fill="none" stroke="${C.base}" stroke-width="1.6"><ellipse cx="24.25" cy="19" rx="2.4" ry="5.2"/><path d="M19.5 19 H29"/></g>
    <rect class="dt" x="17.5" y="29" width="13.5" height="2.2" rx="1.1" fill="${C.gold}"/>
    <rect class="dt" x="19.5" y="32.8" width="9.5" height="2" rx="1" fill="${C.gold}" opacity=".7"/>
    <rect class="dt" x="21.75" y="37" width="5" height="3.2" rx="1" fill="none" stroke="${C.gold}" stroke-width="1.6"/>
    ${gloss(15.5, 8, 8)}</g>
  <g data-part="coverIn" opacity="0"><path d="${COVER}" fill="${C.shade}"/><rect class="dt" x="15" y="8" width="18.5" height="32" rx="2" fill="${C.base}"/></g>
</svg>`,
  glyph: `
  <path d="${PAGE}"/><rect class="ko" x="16" y="10" width="7.5" height="9.5" rx="2.2"/>
  <rect class="ko dt" x="16" y="24" width="17" height="2" rx="1"/><rect class="ko dt" x="16" y="28" width="13" height="2" rx="1"/>
  <g data-part="cover"><path class="gap" d="${COVER}"/><path d="${COVER}"/>
    <circle class="ko" cx="24.25" cy="19" r="6.2"/><circle cx="24.25" cy="19" r="3"/>
    <rect class="ko dt" x="17.5" y="29" width="13.5" height="2.2" rx="1.1"/></g>
  <g data-part="coverIn" opacity="0"><path class="gap" d="${COVER}"/><path d="${COVER}"/></g>`,
  line: `
  <path class="s lt" d="${PAGE}"/><rect class="s" x="16.5" y="10.5" width="7" height="8.5" rx="2"/><path class="dt" d="M16.5 25 H32 M16.5 29.5 H28"/>
  <g data-part="cover"><path class="s" d="${COVER}"/><circle class="s lt" cx="24.25" cy="19" r="5.2"/><path class="dt" d="M18.5 31 H30"/></g>
  <g data-part="coverIn" opacity="0"><path class="s" d="${COVER}"/></g>`,
  parts: { cover: null, coverIn: null },
  motion: [{ verb: "open", part: "cover", hinge: [12, 24], mode: "fold", axis: "x", fold: -0.45, back: "coverIn", hold: 420, material: "soft" }],
  pen: { 0: [26.7, 6.5], 3: [29, 6.5], 6: [29, 6.5] },
};
