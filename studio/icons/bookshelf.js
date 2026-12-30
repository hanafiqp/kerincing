import { solid, gloss } from "./kit.js";
const C = { base: "#D08446", shade: "#A35F28", light: "#F8E3C8", book: "#4C9AFF", bookShade: "#2F78D6", book2: "#FFC23D" };
// A two-bay wooden bookshelf. In the top bay a tall blue book stands next to an empty gap; it is pulled by its top,
// tips out over its bottom right corner into the gap, and drops back upright (paper rustle).
const FRAME = "M10 5 H38 A2.5 2.5 0 0 1 40.5 7.5 V40 H43 V43 H5 V40 H7.5 V7.5 A2.5 2.5 0 0 1 10 5 Z";
const BAY1 = "M13 9.5 H35 A1 1 0 0 1 36 10.5 V22 H12 V10.5 A1 1 0 0 1 13 9.5 Z";
const BAY2 = "M12 26 H36 V38 H12 Z";
const BOOK_A = "M12 12.5 H18.5 V22 H12 Z";        // standing, yellow
const BOOK = "M18.5 11.5 H24.5 V22 H18.5 Z";       // the one that tips out
const FLAT1 = "M12 33 H27 V38 H12 Z";               // book lying flat
const STAND = "M30 28.5 H36 V38 H30 Z";
export default {
  name: "bookshelf", label: "Bookshelf", group: "Home & furniture", story: "A book tips out, then drops back", color: C.base, accent: C.book,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(FRAME, C, 1.2)}${gloss(12, 6.2, 12)}
  <path d="${BAY1}" fill="${C.light}"/><path d="${BAY2}" fill="${C.light}"/>
  <path d="${BOOK_A}" fill="${C.book2}"/>
  <path d="${FLAT1}" fill="${C.book}"/><path d="${STAND}" fill="${C.book}"/>
  <rect class="dt" x="12" y="15" width="6.5" height="1.4" fill="${C.bookShade}"/><rect class="dt" x="30" y="31" width="6" height="1.4" fill="${C.bookShade}"/>
  <g data-part="book"><path d="${BOOK}" fill="${C.book}"/><rect class="dt" x="18.5" y="14" width="6" height="1.4" fill="${C.bookShade}"/></g>
</svg>`,
  glyph: `
  <path d="${FRAME}"/><path class="ko" d="${BAY1}"/><path class="ko" d="${BAY2}"/>
  <path class="gap" d="${BOOK_A}"/><path d="${BOOK_A}"/>
  <path class="gap" d="${FLAT1}"/><path d="${FLAT1}"/><path class="gap" d="${STAND}"/><path d="${STAND}"/>
  <g data-part="book"><path class="gap" d="${BOOK}"/><path d="${BOOK}"/></g>`,
  line: `
  <path class="s" d="${FRAME}"/><path class="s lt" d="${BAY1}"/><path class="s lt" d="${BAY2}"/>
  <path class="s" d="${BOOK_A}"/>
  <path class="s ac" d="${FLAT1}"/><path class="s ac" d="${STAND}"/>
  <g data-part="book"><path class="s ac" d="${BOOK}"/></g>`,
  parts: { book: null },
  motion: [{ verb: "open", part: "book", hinge: [24.5, 22], angle: 26, hold: 380, material: "paper" }],
  pen: { 0: [33.8, 7.4], 4: "M13.3 35.5 L25.7 35.5" },
};
