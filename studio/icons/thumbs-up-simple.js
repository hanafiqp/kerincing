// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "thumbs-up-simple",
  label: "Thumbs up simple",
  group: "Hands",
  story: "Thumb pops up",
  color: "#FFB067",
  accent: "#5B7CFF",
  body: "creature",
  size: 0.5,
  simple: "thumbs-up",
  line: `<g data-part="all"><path class="s" d="M13 21.5 L20.5 6 C24.5 6 27 8.5 27 12.5 L27 19 L37.5 19 C41 19 43.6 21.8 43 25.3 L41 37.5 C40.5 40.2 38.3 42 35.5 42 L13 42"/><path class="s" d="M13 21.5 L8.5 21.5 C6.3 21.5 4.5 23.3 4.5 25.5 L4.5 38 C4.5 40.2 6.3 42 8.5 42 L13 42 Z"/></g>`,
  glyph: `<g data-part="all"><path class="b" d="M13 21.5 L20.5 6 C24.5 6 27 8.5 27 12.5 L27 19 L37.5 19 C41 19 43.6 21.8 43 25.3 L41 37.5 C40.5 40.2 38.3 42 35.5 42 L13 42"/><path class="gap b" d="M13 21.5 L8.5 21.5 C6.3 21.5 4.5 23.3 4.5 25.5 L4.5 38 C4.5 40.2 6.3 42 8.5 42 L13 42 Z"/><path class="b" d="M13 21.5 L8.5 21.5 C6.3 21.5 4.5 23.3 4.5 25.5 L4.5 38 C4.5 40.2 6.3 42 8.5 42 L13 42 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="all"><path d="M13 21.5 L20.5 6 C24.5 6 27 8.5 27 12.5 L27 19 L37.5 19 C41 19 43.6 21.8 43 25.3 L41 37.5 C40.5 40.2 38.3 42 35.5 42 L13 42" fill="#FFB067" stroke="#FFB067"/><path d="M13 21.5 L8.5 21.5 C6.3 21.5 4.5 23.3 4.5 25.5 L4.5 38 C4.5 40.2 6.3 42 8.5 42 L13 42 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M13 21.5 L8.5 21.5 C6.3 21.5 4.5 23.3 4.5 25.5 L4.5 38 C4.5 40.2 6.3 42 8.5 42 L13 42 Z" fill="#FFB067" stroke="#FFB067"/></g></g></svg>`,
  parts: {all: null},
  motion: [{verb: "ring", part: "all", pivot: [12, 42], amp: 10, cycles: 2, tone: "none", sfx: "cheer"}],
};
