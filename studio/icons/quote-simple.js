// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "quote-simple",
  label: "Quote simple",
  group: "Text format",
  story: "Two quote marks hop, one then two",
  color: "#FF6F61",
  body: "rubber",
  size: 0.7,
  simple: "quote",
  line: `<g data-part="mark2"><path class="s" d="M26 29.5 C26 18.5 30.6 11.2 38.6 8.2 A3 3 0 0 1 41 13.7 C38 15.4 36.2 17.6 35.6 20.6 A9 9 0 1 1 26 29.5 Z"/></g><g data-part="mark1"><path class="s" d="M4 29.5 C4 18.5 8.6 11.2 16.6 8.2 A3 3 0 0 1 19 13.7 C16 15.4 14.2 17.6 13.6 20.6 A9 9 0 1 1 4 29.5 Z"/></g>`,
  glyph: `<g data-part="mark2"><path class="b" d="M26 29.5 C26 18.5 30.6 11.2 38.6 8.2 A3 3 0 0 1 41 13.7 C38 15.4 36.2 17.6 35.6 20.6 A9 9 0 1 1 26 29.5 Z"/></g><g data-part="mark1"><path class="b" d="M4 29.5 C4 18.5 8.6 11.2 16.6 8.2 A3 3 0 0 1 19 13.7 C16 15.4 14.2 17.6 13.6 20.6 A9 9 0 1 1 4 29.5 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="mark2"><path d="M26 29.5 C26 18.5 30.6 11.2 38.6 8.2 A3 3 0 0 1 41 13.7 C38 15.4 36.2 17.6 35.6 20.6 A9 9 0 1 1 26 29.5 Z" fill="#FF6F61" stroke="#FF6F61"/></g><g data-part="mark1"><path d="M4 29.5 C4 18.5 8.6 11.2 16.6 8.2 A3 3 0 0 1 19 13.7 C16 15.4 14.2 17.6 13.6 20.6 A9 9 0 1 1 4 29.5 Z" fill="#FF6F61" stroke="#FF6F61"/></g></g></svg>`,
  parts: {mark2: null, mark1: null},
  motion: [{verb: "slide", sfx: "pair", part: "mark1", by: [0, -6], hold: 0, material: "none"}, {verb: "slide", sfx: "none", part: "mark2", by: [0, -6], hold: 0, material: "none", delay: 180}],
};
