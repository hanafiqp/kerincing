import { solid, gloss } from "./kit.js";
const C = { base: "#F0644B", shade: "#C2412B", light: "#FFE3DA", gold: "#FFC94D", goldShade: "#D99A1A", stick: "#C2255C" };
const BODY = "M10 19 H38 A2.5 2.5 0 0 1 40.5 21.2 L43.4 39.6 A3 3 0 0 1 40.4 43 H7.6 A3 3 0 0 1 4.6 39.6 L7.5 21.2 A2.5 2.5 0 0 1 10 19 Z";
const FLAP = "M10 19 H38 A2.5 2.5 0 0 1 40.5 21.5 L41 25 C41 30 35 33 24 33 C13 33 7 30 7 25 L7.5 21.5 A2.5 2.5 0 0 1 10 19 Z";
const HANDLE = "M14.5 20 V15.5 A9.5 9.5 0 0 1 33.5 15.5 V20";
// The flap is sewn to the back of the bag, so open it stands up behind the lipstick.
const STICK = "M26 24 V13.5 L31 11 A1 1 0 0 1 32 12 V24 Z";
export default {
  name: "handbag", label: "Handbag", group: "Clothing", story: "Clasp snaps, flap opens, lipstick peeks", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <path d="${HANDLE}" fill="none" stroke="${C.shade}" stroke-width="3.4" stroke-linecap="round"/>
  <g data-part="inside" opacity="0"><path d="${FLAP}" fill="${C.light}"/></g>
  <g data-part="stick" ><g transform="translate(-5 9)"><path d="${STICK}" fill="${C.stick}"/><rect x="25" y="17" width="8" height="8" fill="${C.gold}"/></g></g>
  ${solid(BODY, C, 1.2)}
  <g data-part="flap"><path class="sh" d="${FLAP}" fill="${C.shade}" transform="translate(0 1.8)"/><path d="${FLAP}" fill="${C.base}"/>
    ${gloss(12, 21.5, 12)}
    <g data-part="clasp"><rect class="sh" x="20.5" y="28.5" width="7" height="8" rx="2.4" fill="${C.goldShade}" transform="translate(0 1)"/><rect x="20.5" y="28.5" width="7" height="8" rx="2.4" fill="${C.gold}"/></g></g>
</svg>`,
  glyph: `
  <path d="M12.8 20 V15.5 A11.2 11.2 0 0 1 35.2 15.5 V20 H31.8 V15.5 A7.8 7.8 0 0 0 16.2 15.5 V20 Z"/>
  <g data-part="inside" opacity="0"><path class="gap" d="${FLAP}"/><path class="t2" d="${FLAP}"/></g>
  <g data-part="stick"><g transform="translate(-5 9)"><path class="gap" d="${STICK}"/><path d="${STICK}"/><rect class="ko" x="25" y="16.5" width="8" height="1.8"/></g></g>
  <path class="gap" d="${BODY}"/><path d="${BODY}"/>
  <g data-part="flap"><path class="gap" d="${FLAP}"/><path d="${FLAP}"/>
    <g data-part="clasp"><rect class="gap" x="20.5" y="28.5" width="7" height="8" rx="2.4"/><rect x="20.5" y="28.5" width="7" height="8" rx="2.4"/></g></g>`,
  line: `
  <path d="${HANDLE}"/>
  <g data-part="inside" opacity="0"><path class="s lt" d="${FLAP}"/></g>
  <g data-part="stick"><g transform="translate(-5 9)"><path class="s ac" d="${STICK}"/><path d="M26 17.5 H32"/></g></g>
  <path class="s" d="${BODY}"/>
  <g data-part="flap"><path class="s" d="${FLAP}"/>
    <g data-part="clasp"><rect class="s lt" x="20.5" y="28.5" width="7" height="8" rx="2.4"/></g></g>`,
  accent: "#FFC94D",
  parts: { inside: null, stick: null, flap: null, clasp: "flap" },
  motion: [{ verb: "open", part: "flap", hinge: [24, 19], mode: "fold", fold: -0.5, back: "inside", pop: "clasp", hold: 420, reveal: "stick", revealBy: -11, material: "leather" }],
  pen: { 2: "M29 12.3 L29 22.7", 4: [57.2, 7.4] },
};
