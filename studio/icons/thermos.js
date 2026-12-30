import { solid, gloss } from "./kit.js";
const C = { base: "#9B6BE8", shade: "#7146C2", light: "#EEE3FF", neck: "#D7DCE4", steam: "#D6C4F7" };
// A vacuum flask: tall body with rounded shoulders, a carry handle on the side, a cream label,
// and a cup-cap screwed on top over a metal neck. The cap twists (ticking threads), lifts off,
// and steam escapes from the neck. The twist runs on an inner group so it does not fight
// the lift on the outer cap group.
const BODY = "M20 16 H28 C30.6 16 32.5 18 32.5 20.5 V40.5 A3.5 3.5 0 0 1 29 44 H19 A3.5 3.5 0 0 1 15.5 40.5 V20.5 C15.5 18 17.4 16 20 16 Z";
const HANDLE = "M32.5 23 H35 A2.5 2.5 0 0 1 37.5 25.5 V33.5 A2.5 2.5 0 0 1 35 36 H32.5";
const LABEL = `x="18.5" y="27" width="11" height="9" rx="2"`;
const NECK = `x="19.5" y="11" width="9" height="6" rx="1.5"`;
const CAP = "M18.5 6 H29.5 A2 2 0 0 1 31.5 8 L32.2 15.5 A1.5 1.5 0 0 1 30.7 17 H17.3 A1.5 1.5 0 0 1 15.8 15.5 L16.5 8 A2 2 0 0 1 18.5 6 Z";
const wispL = (x, y, h = 6, a = 1.5) => `M${x} ${y} C${x - a} ${y - h / 3} ${x + a} ${y - h * 0.53} ${x} ${y - h}`;
const wispG = (x, y, h = 6, a = 1.5, w = 1.2) =>
  `M${x - w} ${y} C${x - a - w} ${y - h / 3} ${x + a - w} ${y - h * 0.53} ${x - w} ${y - h} A${w} ${w} 0 0 1 ${x + w} ${y - h} ` +
  `C${x + a + w} ${y - h * 0.53} ${x - a + w} ${y - h / 3} ${x + w} ${y} A${w} ${w} 0 0 1 ${x - w} ${y} Z`;
export default {
  name: "thermos", label: "Thermos", group: "Drinks", story: "Cap twists off, steam escapes", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <rect ${NECK} fill="${C.neck}"/>
  <path class="sh" d="${HANDLE}" fill="none" stroke="${C.shade}" stroke-width="3" stroke-linecap="round" transform="translate(0 1.4)"/><path d="${HANDLE}" fill="none" stroke="${C.base}" stroke-width="3" stroke-linecap="round"/>
  ${solid(BODY, C, 1.6)}
  <rect ${LABEL} fill="${C.light}"/>
  <rect class="hl" x="18" y="20" width="2" height="5" rx="1" fill="#fff" opacity=".4"/>
  <g data-part="cap"><g data-part="twist">${solid(CAP, C, 1.2)}
    <rect class="dt" x="16.2" y="12.5" width="15.6" height="1.6" fill="${C.shade}"/>${gloss(19, 8.6, 5)}</g></g>
  <g data-part="steam" opacity="0"><g data-part="puffs" fill="none" stroke="${C.steam}" stroke-width="2.4" stroke-linecap="round">
    <path d="${wispL(21.5, 11.5)}"/><path d="${wispL(26.5, 11)}"/></g></g>
</svg>`,
  glyph: `
  <rect ${NECK}/>
  <path d="M32.5 21 H35 A4.5 4.5 0 0 1 39.5 25.5 V33.5 A4.5 4.5 0 0 1 35 38 H32.5 V34 H35 A.5 .5 0 0 0 35.5 33.5 V25.5 A.5 .5 0 0 0 35 25 H32.5 Z"/>
  <path class="gap" d="${BODY}"/><path d="${BODY}"/>
  <rect class="ko" ${LABEL}/>
  <g data-part="cap"><g data-part="twist"><path class="gap" d="${CAP}"/><path d="${CAP}"/></g></g>
  <g data-part="steam" opacity="0"><g data-part="puffs"><path d="${wispG(21.5, 11.5)}"/><path d="${wispG(26.5, 11)}"/></g></g>`,
  line: `
  <rect class="s lt" ${NECK}/>
  <path d="${HANDLE}"/>
  <path class="s" d="${BODY}"/>
  <rect class="s lt" ${LABEL}/>
  <g data-part="cap"><g data-part="twist"><path class="s" d="${CAP}"/></g></g>
  <g data-part="steam" opacity="0"><g data-part="puffs"><path d="${wispL(21.5, 11.5)}"/><path d="${wispL(26.5, 11)}"/></g></g>`,
  parts: { cap: null, twist: "cap", steam: null, puffs: "steam" },
  motion: [
    { verb: "ring", part: "twist", pivot: [24, 17], style: "rattle", amp: 4, tone: "tick" },
    { verb: "slide", sfx: "pop", part: "cap", by: [0, -7], hold: 520, delay: 950 },
    { verb: "light", glow: "steam", rays: "puffs", hold: 420, tone: "none", delay: 1100 },
  ],
  pen: { 2: [41.6, 6.2] },
};
