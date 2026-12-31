// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "bookshelf-simple",
  label: "Bookshelf simple",
  group: "Home & furniture",
  story: "A book tips out, then drops back",
  color: "#D08446",
  accent: "#4C9AFF",
  simple: "bookshelf",
  line: `<path class="s" d="M9 5 H39 A4 4 0 0 1 43 9 V39 A4 4 0 0 1 39 43 H9 A4 4 0 0 1 5 39 V9 A4 4 0 0 1 9 5 Z"/><path d="M5 24 H43 M13.5 14 V24 M34.5 33 V43 M27 33 V43"/><g data-part="book"><path d="M21 14 V24 M28.5 24 L33.5 14.5"/></g>`,
  glyph: `<path class="b" d="M9 5 H39 A4 4 0 0 1 43 9 V39 A4 4 0 0 1 39 43 H9 A4 4 0 0 1 5 39 V9 A4 4 0 0 1 9 5 Z"/><g data-part="book"><path class="ko i" d="M21 14 V24"/><path class="ko i" d="M28.5 24 L33.5 14.5"/></g><path class="ko i" d="M5 24 H43"/><path class="ko i" d="M13.5 14 V24"/><path class="ko i" d="M34.5 33 V43"/><path class="ko i" d="M27 33 V43"/>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5 H39 A4 4 0 0 1 43 9 V39 A4 4 0 0 1 39 43 H9 A4 4 0 0 1 5 39 V9 A4 4 0 0 1 9 5 Z" fill="#D08446" stroke="#D08446"/><g data-part="book"><path d="M21 14 V24" fill="none" stroke="#fff"/><path d="M28.5 24 L33.5 14.5" fill="none" stroke="#fff"/></g><path d="M5 24 H43" fill="none" stroke="#fff"/><path d="M13.5 14 V24" fill="none" stroke="#fff"/><path d="M34.5 33 V43" fill="none" stroke="#fff"/><path d="M27 33 V43" fill="none" stroke="#fff"/></g></svg>`,
  parts: {book: null},
  motion: [{verb: "open", part: "book", hinge: [24.5, 22], angle: 26, hold: 380, material: "paper"}],
};
