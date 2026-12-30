import { solid, gloss } from "./kit.js";
const C = { base: "#F472B6", shade: "#D4468E", light: "#FDE2F0", accent: "#60A5FA", accentShade: "#3B82E0" };
const PAPER = "#FFFDF8";
// Address book: a cover with a person on it, A-Z tabs peeking out on the right.
// The cover swings open on its spine (left edge) and shows its inside and the contact pages.
const COVER = "M13 5 H35 A3 3 0 0 1 38 8 V40 A3 3 0 0 1 35 43 H13 A3 3 0 0 1 10 40 V8 A3 3 0 0 1 13 5 Z";
const TABS = "M34 10 H40 A2 2 0 0 1 42 12 V14 A2 2 0 0 1 40 16 H34 Z M34 19.5 H40 A2 2 0 0 1 42 21.5 V23.5 A2 2 0 0 1 40 25.5 H34 Z M34 29 H40 A2 2 0 0 1 42 31 V33 A2 2 0 0 1 40 35 H34 Z";
const SHOULDERS = "M18 34 C18 29.2 21.6 26.8 26.5 26.8 C31.4 26.8 35 29.2 35 34 A1.6 1.6 0 0 1 33.4 35.6 H19.6 A1.6 1.6 0 0 1 18 34 Z";
const HINGE = [12, 24];
export default {
  name: "contacts-book", label: "Contacts book", group: "Communication", story: "Cover swings open on the contact pages", color: C.base, accent: C.accent,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <path d="${TABS}" fill="${C.accent}"/>
  <g data-part="inside" opacity="0"><path d="${COVER}" fill="${C.shade}"/></g>
  <rect x="11" y="6" width="26" height="36" rx="2" fill="${PAPER}"/>
  <circle class="dt" cx="17" cy="13" r="2.4" fill="${C.light}"/><rect class="dt" x="21" y="12" width="12" height="2" rx="1" fill="${C.light}"/>
  <circle class="dt" cx="17" cy="21" r="2.4" fill="${C.light}"/><rect class="dt" x="21" y="20" width="10" height="2" rx="1" fill="${C.light}"/>
  <circle class="dt" cx="17" cy="29" r="2.4" fill="${C.light}"/><rect class="dt" x="21" y="28" width="12" height="2" rx="1" fill="${C.light}"/>
  <g data-part="cover">${solid(COVER, C, 1.6)}
    <rect x="10" y="6.5" width="4.5" height="35" rx="1.5" fill="${C.shade}" opacity=".55"/>
    <circle cx="26.5" cy="18.5" r="4.8" fill="${C.light}"/>
    <path d="${SHOULDERS}" fill="${C.light}"/>
    ${gloss(17, 8, 9)}</g>
</svg>`,
  glyph: `
  <path d="${TABS}"/>
  <g data-part="inside" opacity="0"><path d="${COVER}"/></g>
  <rect x="11" y="6" width="26" height="36" rx="2"/>
  <rect class="ko" x="15" y="11" width="17" height="2.6" rx="1.3"/><rect class="ko" x="15" y="18" width="13" height="2.6" rx="1.3"/>
  <g data-part="cover"><path class="gap" d="${COVER}"/><path d="${COVER}"/>
    <circle class="ko" cx="26.5" cy="18.5" r="4.8"/><path class="ko" d="${SHOULDERS}"/><rect class="ko dt" x="14.6" y="8" width="1.6" height="32" rx=".8"/></g>`,
  line: `
  <path class="s ac" d="${TABS}"/>
  <g data-part="inside" opacity="0"><path class="s" d="${COVER}"/></g>
  <rect class="s lt" x="11" y="6" width="26" height="36" rx="2"/>
  <path d="M16 12.5 H31 M16 19.5 H27"/>
  <g data-part="cover"><path class="s" d="${COVER}"/>
    <circle class="s lt" cx="26.5" cy="18.5" r="4.8"/><path class="s lt" d="${SHOULDERS}"/><path class="dt" d="M14.8 8 V40"/></g>`,
  parts: { inside: null, cover: null },
  motion: [{ verb: "open", part: "cover", hinge: HINGE, mode: "fold", axis: "x", fold: -0.28, back: "inside", hold: 650, material: "paper" }],
  pen: { 6: [12.8, 6.2] },
};
