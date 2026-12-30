import { solid, gloss } from "./kit.js";
const C = { base: "#2FBF71", shade: "#1F9455", light: "#DDF7E8", glass: "#DDF2FF", glassShade: "#A9CDE6", glow: "#7CFFB2", book: "#3A4A7A" };
// Automatic passport e-gate: two posts, a passport reader on the left post, a lamp on the right,
// and two glass flaps that slide back into the posts once the passport is read.
const POST_L = "M8.5 10 H13.5 A3 3 0 0 1 16.5 13 V43 H5.5 V13 A3 3 0 0 1 8.5 10 Z";
const POST_R = "M34.5 10 H39.5 A3 3 0 0 1 42.5 13 V43 H31.5 V13 A3 3 0 0 1 34.5 10 Z";
const FLAP_L = "M15 21 H23.5 V33 H15 Z";
const FLAP_R = "M24.5 21 H33 V33 H24.5 Z";
const READER = "M8.5 15 H13.5 V21 H8.5 Z";
export default {
  name: "passport-control", label: "Passport control", group: "Airport", story: "Passport read, lamp lights, gate opens", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="flapL"><rect x="15" y="19" width="8.5" height="16" rx="1.5" fill="${C.glass}"/><rect class="dt" x="17" y="21" width="1.6" height="12" rx=".8" fill="#fff"/></g>
  <g data-part="flapR"><rect x="24.5" y="19" width="8.5" height="16" rx="1.5" fill="${C.glass}"/><rect class="dt" x="26.5" y="21" width="1.6" height="12" rx=".8" fill="#fff"/></g>
  ${solid(POST_L, C, 0)}${solid(POST_R, C, 0)}
  <rect class="sh" x="5.5" y="41" width="11" height="2" fill="${C.shade}"/><rect class="sh" x="31.5" y="41" width="11" height="2" fill="${C.shade}"/>
  <rect x="8.5" y="15" width="5" height="6" rx="1" fill="${C.book}"/><rect class="dt" x="10" y="16.6" width="2" height="2" rx="1" fill="#FFC94D"/>
  <circle cx="37" cy="17" r="3.2" fill="${C.light}"/>
  <circle data-part="go" cx="37" cy="17" r="3.2" fill="${C.glow}" opacity="0"/>
</svg>`,
  glyph: `
  <g data-part="flapL"><rect class="t2" x="15" y="19" width="8.5" height="16" rx="1.5"/></g>
  <g data-part="flapR"><rect class="t2" x="24.5" y="19" width="8.5" height="16" rx="1.5"/></g>
  <path class="gap" d="${POST_L}"/><path d="${POST_L}"/><path class="gap" d="${POST_R}"/><path d="${POST_R}"/>
  <path class="ko" d="${READER}"/>
  <circle class="ko" cx="37" cy="17" r="3.2"/>
  <circle data-part="go" class="lit" cx="37" cy="17" r="1.6" opacity="0"/>`,
  line: `
  <g data-part="flapL"><rect class="s lt" x="15" y="19" width="8.5" height="16" rx="1.5"/></g>
  <g data-part="flapR"><rect class="s lt" x="24.5" y="19" width="8.5" height="16" rx="1.5"/></g>
  <path class="s" d="${POST_L}"/><path class="s" d="${POST_R}"/>
  <path class="s lt" d="${READER}"/>
  <circle class="s lt" cx="37" cy="17" r="3"/>
  <circle data-part="go" class="lit" cx="37" cy="17" r="3" opacity="0"/>`,
  parts: { flapL: null, flapR: null, go: null },
  motion: [
    { verb: "light", sfx: "beep", glow: "go", hold: 900 },
    { verb: "slide", part: "flapL", by: [-7, 0], hold: 420, material: "whoosh", delay: 220 },
    { verb: "slide", part: "flapR", by: [7, 0], hold: 420, material: "none", delay: 220 },
  ],
  pen: { 2: [41.6, 6.3], 3: [22.4, 6.3] },
};
