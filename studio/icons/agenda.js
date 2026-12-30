import { solid } from "./kit.js";
const C = { base: "#8E5BE8", shade: "#6A3CC2", light: "#EDE3FF" };
const S = { base: "#FFA62B", shade: "#D9810C" };
const P = { base: "#FFFCF6", shade: "#E4DCCD" };
// Planner book: purple cover hinged at the spine (left), pages peek out on the right,
// a strap from the back cover snaps across the front edge.
const COVER = "M10.5 5 H35 A3 3 0 0 1 38 8 V40 A3 3 0 0 1 35 43 H10.5 A2.5 2.5 0 0 1 8 40.5 V7.5 A2.5 2.5 0 0 1 10.5 5 Z";
const PAGES = "M10 6 H39.5 A2.5 2.5 0 0 1 42 8.5 V39.5 A2.5 2.5 0 0 1 39.5 42 H10 Z";
const LABEL = `x="14" y="11" width="17" height="7" rx="2"`;
const STRAP = "M31 20.5 H40.5 A3.5 3.5 0 0 1 44 24 A3.5 3.5 0 0 1 40.5 27.5 H31 A3.5 3.5 0 0 1 31 20.5 Z";
const SLOT = `x="14" y="25" width="16" height="6" rx="2"`;
export default {
  name: "agenda", label: "Agenda", group: "Time", story: "Strap snaps, cover swings open", color: C.base, accent: S.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <path class="sh" d="${PAGES}" fill="${P.shade}" transform="translate(0 1.6)"/><path d="${PAGES}" fill="${P.base}"/>
  <rect class="dt" x="14" y="12" width="20" height="2" rx="1" fill="${P.shade}"/><rect class="dt" x="14" y="18" width="16" height="2" rx="1" fill="${P.shade}"/>
  <rect ${SLOT} fill="${C.light}"/>
  <rect class="dt" x="14" y="35" width="18" height="2" rx="1" fill="${P.shade}"/>
  <g data-part="cover">${solid(COVER, C, 1.6)}
    <rect class="dt" x="8" y="5" width="3.5" height="38" fill="${C.shade}" opacity=".6"/>
    <rect ${LABEL} fill="${C.light}"/></g>
  <path data-part="lining" d="${COVER}" fill="${C.shade}" opacity="0"/>
  <g data-part="strap">${solid(STRAP, S, 1.2)}<circle class="dt" cx="33" cy="24" r="1.6" fill="${S.shade}"/></g>
</svg>`,
  glyph: `
  <path d="${PAGES}"/><rect class="ko" ${SLOT}/>
  <g data-part="cover"><path class="gap" d="${COVER}"/><path d="${COVER}"/><rect class="ko" ${LABEL}/></g>
  <path data-part="lining" d="${COVER}" opacity="0"/>
  <g data-part="strap"><path class="gap" d="${STRAP}"/><path d="${STRAP}"/><circle class="ko dt" cx="33" cy="24" r="1.6"/></g>`,
  line: `
  <path class="s lt" d="${PAGES}"/><rect class="s" ${SLOT}/><path class="dt" d="M14.5 13 H33 M14.5 36 H31"/>
  <g data-part="cover"><path class="s" d="${COVER}"/><rect class="s lt" ${LABEL}/></g>
  <path data-part="lining" class="s" d="${COVER}" opacity="0"/>
  <g data-part="strap"><path class="s ac" d="${STRAP}"/><circle class="dot dt" cx="33" cy="24" r="1.4"/></g>`,
  parts: { cover: null, lining: null, strap: null },
  motion: [{ verb: "open", part: "cover", hinge: [8, 24], mode: "fold", axis: "x", fold: -0.26, back: "lining", pop: "strap", hold: 650, material: "leather" }],
  pen: { 0: [33.8, 7.4], 1: "M15.3 28 L28.7 28", 3: [114.2, 7.4] },
};
