import { solid, gloss } from "./kit.js";
const C = { base: "#FFB020", shade: "#D98A00", light: "#FFE6A8", string: "#E5484D", pin: "#8A94A8" };
// The tag hangs on a pin by its string and swings from that pin.
const TAG = "M22 10.3 Q24 8.6 26 10.3 L35 17.6 Q36 18.4 36 19.8 V39 A3 3 0 0 1 33 42 H15 A3 3 0 0 1 12 39 V19.8 Q12 18.4 13 17.6 Z";
const LABEL = `x="16" y="26" width="16" height="9" rx="2.5"`;
export default {
  name: "price-tag", label: "Price tag", group: "Payments", story: "Tag swings on its string", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="tag">${solid(TAG, C, 1.5)}
    <circle cx="24" cy="16.5" r="2.4" fill="${C.shade}"/>
    <rect ${LABEL} fill="${C.light}"/>
    <rect class="dt" x="19" y="29" width="10" height="1.6" rx=".8" fill="${C.shade}"/><rect class="dt" x="19" y="31.6" width="6" height="1.6" rx=".8" fill="${C.shade}"/>
    <path d="M24 16.5 C21.6 12.5 22 7.5 24 4.5" fill="none" stroke="${C.string}" stroke-width="2" stroke-linecap="round"/>
    ${gloss(15, 21, 5)}</g>
  <circle cx="24" cy="4.5" r="2.2" fill="${C.pin}"/>
</svg>`,
  glyph: `
  <g data-part="tag"><path d="${TAG}"/><circle class="ko" cx="24" cy="16.5" r="2.4"/><rect class="ko" ${LABEL}/>
    <rect x="23" y="4.5" width="2" height="10" rx="1"/></g>
  <circle cx="24" cy="4.5" r="2.2"/>`,
  line: `
  <g data-part="tag"><path class="s" d="${TAG}"/><circle cx="24" cy="16.5" r="2.2"/><rect class="s lt" ${LABEL}/>
    <path d="M24 14.3 C22.4 11.5 22.6 8 24 5.5"/><path class="dt" d="M19.5 30.5 H28.5"/></g>
  <circle class="dot" cx="24" cy="4.5" r="1.6"/>`,
  parts: { tag: null },
  motion: [{ verb: "ring", part: "tag", pivot: [24, 4.5], style: "swing", amp: 14, cycles: 3, tone: "none", sfx: "rustle" }],
  pen: { 0: [13.4, 6.9] },
};
