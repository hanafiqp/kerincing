import { solid, gloss } from "./kit.js";
const C = { base: "#FF7EB6", shade: "#E0559A", light: "#FFD3E8", coin: "#FFC94D", coinShade: "#D99A1A" };
// Side view, facing right. The coin waits half out of the slot, behind the body, and gets pushed in.
const BODY = "M7 27 A16 12 0 0 1 39 27 A16 12 0 0 1 7 27 Z";
const SNOUT = "M39 22 H41 A3 3 0 0 1 44 25 V29 A3 3 0 0 1 41 32 H39 Z";
const EAR = "M27.5 18.5 L30.6 10.6 Q31.4 9 32.8 10.2 L37.5 18 Z";
const LEGS = "M12 34 H18 V40.5 A2.5 2.5 0 0 1 15.5 43 H14.5 A2.5 2.5 0 0 1 12 40.5 Z M28 34 H34 V40.5 A2.5 2.5 0 0 1 31.5 43 H30.5 A2.5 2.5 0 0 1 28 40.5 Z";
const coinDisc = (r) => `M${20 - r} 11.5 A${r} ${r} 0 1 0 ${20 + r} 11.5 A${r} ${r} 0 1 0 ${20 - r} 11.5 Z`;
export default {
  name: "piggy-bank", label: "Piggy bank", group: "Payments", story: "Coin plops in, the pig squashes", color: C.base,
  body: "ceramic", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="coin"><path d="${coinDisc(5)}" fill="${C.coin}"/><rect class="dt" x="19" y="8.5" width="2" height="6" rx="1" fill="${C.coinShade}"/></g>
  <g data-part="pig">
    <path d="${LEGS}" fill="${C.shade}"/>
    <path d="${EAR}" fill="${C.shade}"/>
    <path class="dt" d="M7.5 25 C4 25 3.5 21 6 21 C8 21 7.5 24 5 23.5" fill="none" stroke="${C.shade}" stroke-width="1.8" stroke-linecap="round"/>
    ${solid(BODY, C, 1.5)}
    <path d="${SNOUT}" fill="${C.shade}"/>
    <circle class="dt" cx="41.2" cy="25.6" r=".9" fill="${C.base}"/><circle class="dt" cx="41.2" cy="28.6" r=".9" fill="${C.base}"/>
    <rect x="15.5" y="16.6" width="9" height="2.6" rx="1.3" fill="${C.shade}"/>
    <circle cx="33.5" cy="23" r="1.7" fill="#3B1D3A"/>
    ${gloss(12, 21.5, 7)}</g>
</svg>`,
  glyph: `
  <g data-part="coin"><path d="${coinDisc(5)}"/></g>
  <g data-part="pig">
    <path d="${LEGS}"/><path d="${EAR}"/>
    <path class="gap" d="${BODY}"/><path d="${BODY}"/>
    <path class="gap" d="${SNOUT}"/><path d="${SNOUT}"/><circle class="ko dt" cx="41.2" cy="25.6" r=".9"/><circle class="ko dt" cx="41.2" cy="28.6" r=".9"/>
    <rect class="ko" x="15.5" y="16.6" width="9" height="2.6" rx="1.3"/>
    <circle class="ko" cx="33.5" cy="23" r="1.8"/></g>`,
  line: `
  <g data-part="coin"><path class="s lt" d="${coinDisc(5)}"/><path class="dt" d="M20 9.5 V13.5"/></g>
  <g data-part="pig">
    <path class="s" d="${LEGS}"/><path class="s" d="${EAR}"/>
    <path class="dt" d="M7.2 25.5 C4.5 25.5 4 21.5 6.4 21.5"/>
    <path class="s" d="${BODY}"/><path class="s" d="${SNOUT}"/>
    <path d="M17 18 H23"/>
    <circle class="dot" cx="33.5" cy="23" r="1.4"/></g>`,
  parts: { coin: null, pig: null },
  motion: [{ verb: "press", sfx: "coin", part: "coin", depth: 8.5, hold: 450, squash: "pig" }],
  pen: { 5: [1.4, 6.4] },
};
