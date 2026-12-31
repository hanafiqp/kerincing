// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "restaurant-front-simple",
  label: "Restaurant simple",
  group: "Buildings",
  story: "Pops",
  color: "#4CAF50",
  simple: "restaurant-front",
  line: `<path class="s" d="M6 42 V10 A4 4 0 0 1 10 6 H38 A4 4 0 0 1 42 10 V42"/><g data-part="dish"><path class="s ac" d="M34.5 14 C31.5 16.5 30.5 21 31 26 H34.5 Z"/><path d="M13.4 14 V19 A5.4 5.4 0 0 0 24.2 19 V14 M18.8 14 V34 M34.5 14 V34"/></g><path d="M4 42 H44"/>`,
  glyph: `<path class="b" d="M6 42 V10 A4 4 0 0 1 10 6 H38 A4 4 0 0 1 42 10 V42"/><path class="i" d="M4 42 H44"/><g data-part="dish"><path class="ko i" d="M13.4 14 V19 A5.4 5.4 0 0 0 24.2 19 V14"/><path class="ko i" d="M18.8 14 V34"/><path class="ko i" d="M34.5 14 V34"/><path class="ko b" d="M34.5 14 C31.5 16.5 30.5 21 31 26 H34.5 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 42 V10 A4 4 0 0 1 10 6 H38 A4 4 0 0 1 42 10 V42" fill="#4CAF50" stroke="#4CAF50"/><path d="M4 42 H44" fill="none" stroke="#4CAF50"/><g data-part="dish"><path d="M13.4 14 V19 A5.4 5.4 0 0 0 24.2 19 V14" fill="none" stroke="#fff"/><path d="M18.8 14 V34" fill="none" stroke="#fff"/><path d="M34.5 14 V34" fill="none" stroke="#fff"/><path d="M34.5 14 C31.5 16.5 30.5 21 31 26 H34.5 Z" fill="#fff" stroke="#fff"/></g></g></svg>`,
  parts: {dish: null},
  motion: [{verb: "pop", part: "dish", scale: 1.1, beats: 2, sfx: "success"}],
};
