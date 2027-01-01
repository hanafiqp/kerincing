// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "filing-cabinet-simple",
  label: "Filing cabinet simple",
  group: "Home things",
  story: "Third drawer down",
  color: "#7C8DB5",
  accent: "#FF8A3D",
  body: "metal",
  size: 2.4,
  simple: "filing-cabinet",
  line: `<g data-part="cabinet"><path class="s" d="M13 4.5 H35 A5 5 0 0 1 40 9.5 V38.5 A5 5 0 0 1 35 43.5 H13 A5 5 0 0 1 8 38.5 V9.5 A5 5 0 0 1 13 4.5 Z"/><path d="M8 24 H40"/></g><g data-part="drawer"><path d="M20 14.3 H28"/></g><g data-part="low"><path d="M20 33.7 H28"/></g>`,
  glyph: `<g data-part="cabinet"><path class="b" d="M13 4.5 H35 A5 5 0 0 1 40 9.5 V38.5 A5 5 0 0 1 35 43.5 H13 A5 5 0 0 1 8 38.5 V9.5 A5 5 0 0 1 13 4.5 Z"/><path class="ko i" d="M8 24 H40"/></g><g data-part="drawer"><path class="ko i" d="M20 14.3 H28"/></g><g data-part="low"><path class="ko i" d="M20 33.7 H28"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="cabinet"><path d="M13 4.5 H35 A5 5 0 0 1 40 9.5 V38.5 A5 5 0 0 1 35 43.5 H13 A5 5 0 0 1 8 38.5 V9.5 A5 5 0 0 1 13 4.5 Z" fill="#7C8DB5" stroke="#7C8DB5"/><path d="M8 24 H40" fill="none" stroke="#fff"/></g><g data-part="drawer"><path d="M20 14.3 H28" fill="none" stroke="#fff"/></g><g data-part="low"><path d="M20 33.7 H28" fill="none" stroke="#fff"/></g></g></svg>`,
  parts: {cabinet: null, drawer: null, low: null},
  motion: [{verb: "slide", part: "drawer", by: [0, 2.4], hold: 140, sfx: "latch"}],
};
