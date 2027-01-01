// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "day-plan-simple",
  label: "Day plan simple",
  group: "Trips",
  story: "The day fills up",
  color: "#FF8A3D",
  accent: "#FFBE2E",
  body: "paper",
  size: 0.3,
  simple: "day-plan",
  line: `<g data-part="page"><path class="s" d="M11 4.5 H37 A5 5 0 0 1 42 9.5 V38.5 A5 5 0 0 1 37 43.5 H11 A5 5 0 0 1 6 38.5 V9.5 A5 5 0 0 1 11 4.5 Z"/><path d="M15 36 H33"/></g><g data-part="sun"><circle class="pt" cx="24" cy="20" r="3.6"/><path d="M33 20 L33.3 20 M30.36 26.36 L30.58 26.58 M24 29 L24 29.3 M17.64 26.36 L17.42 26.58 M15 20 L14.7 20 M17.64 13.64 L17.42 13.42 M24 11 L24 10.7 M30.36 13.64 L30.58 13.42"/></g>`,
  glyph: `<g data-part="page"><path class="b" d="M11 4.5 H37 A5 5 0 0 1 42 9.5 V38.5 A5 5 0 0 1 37 43.5 H11 A5 5 0 0 1 6 38.5 V9.5 A5 5 0 0 1 11 4.5 Z"/><path class="ko i" d="M15 36 H33"/></g><g data-part="sun"><circle class="ko pt" cx="24" cy="20" r="3.6"/><path class="ko i" d="M33 20 L33.3 20"/><path class="ko i" d="M30.36 26.36 L30.58 26.58"/><path class="ko i" d="M24 29 L24 29.3"/><path class="ko i" d="M17.64 26.36 L17.42 26.58"/><path class="ko i" d="M15 20 L14.7 20"/><path class="ko i" d="M17.64 13.64 L17.42 13.42"/><path class="ko i" d="M24 11 L24 10.7"/><path class="ko i" d="M30.36 13.64 L30.58 13.42"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="page"><path d="M11 4.5 H37 A5 5 0 0 1 42 9.5 V38.5 A5 5 0 0 1 37 43.5 H11 A5 5 0 0 1 6 38.5 V9.5 A5 5 0 0 1 11 4.5 Z" fill="#FF8A3D" stroke="#FF8A3D"/><path d="M15 36 H33" fill="none" stroke="#fff"/></g><g data-part="sun"><circle cx="24" cy="20" r="3.6" fill="#fff"/><path d="M33 20 L33.3 20" fill="none" stroke="#fff"/><path d="M30.36 26.36 L30.58 26.58" fill="none" stroke="#fff"/><path d="M24 29 L24 29.3" fill="none" stroke="#fff"/><path d="M17.64 26.36 L17.42 26.58" fill="none" stroke="#fff"/><path d="M15 20 L14.7 20" fill="none" stroke="#fff"/><path d="M17.64 13.64 L17.42 13.42" fill="none" stroke="#fff"/><path d="M24 11 L24 10.7" fill="none" stroke="#fff"/><path d="M30.36 13.64 L30.58 13.42" fill="none" stroke="#fff"/></g></g></svg>`,
  parts: {page: null, sun: null},
  motion: [{verb: "slide", part: "page", by: [0, -2.6], hold: 50, sfx: "rustle"}, {verb: "spin", part: "sun", pivot: [24, 20], turns: 0.5, duration: 800, sfx: "none"}],
};
