// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "image-simple",
  label: "Image simple",
  group: "Basics",
  story: "Sun hops over the hills",
  color: "#3F9BFF",
  accent: "#FFC83D",
  body: "paper",
  size: 0.8,
  simple: "image",
  line: `<path class="s" d="M13 8 H35 A7 7 0 0 1 42 15 V33 A7 7 0 0 1 35 40 H13 A7 7 0 0 1 6 33 V15 A7 7 0 0 1 13 8 Z"/><g data-part="sun"><path class="s lt" d="M20 18.5 A3 3 0 0 1 17 21.5 A3 3 0 0 1 14 18.5 A3 3 0 0 1 17 15.5 A3 3 0 0 1 20 18.5 Z"/></g><path d="M7.5 35.5 17 26.5l7 6 8.5-9 9.5 9"/>`,
  glyph: `<path class="b" d="M13 8 H35 A7 7 0 0 1 42 15 V33 A7 7 0 0 1 35 40 H13 A7 7 0 0 1 6 33 V15 A7 7 0 0 1 13 8 Z"/><g data-part="sun"><path class="ko i" d="M20 18.5 A3 3 0 0 1 17 21.5 A3 3 0 0 1 14 18.5 A3 3 0 0 1 17 15.5 A3 3 0 0 1 20 18.5 Z"/></g><path class="ko i" d="M7.5 35.5 17 26.5l7 6 8.5-9 9.5 9"/>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M13 8 H35 A7 7 0 0 1 42 15 V33 A7 7 0 0 1 35 40 H13 A7 7 0 0 1 6 33 V15 A7 7 0 0 1 13 8 Z" fill="#3F9BFF" stroke="#3F9BFF"/><g data-part="sun"><path d="M20 18.5 A3 3 0 0 1 17 21.5 A3 3 0 0 1 14 18.5 A3 3 0 0 1 17 15.5 A3 3 0 0 1 20 18.5 Z" fill="none" stroke="#fff"/></g><path d="M7.5 35.5 17 26.5l7 6 8.5-9 9.5 9" fill="none" stroke="#fff"/></g></svg>`,
  parts: {sun: null},
  motion: [{verb: "slide", part: "sun", by: [8, -1], hold: 200, sfx: "view"}],
};
