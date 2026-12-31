// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "database-simple",
  label: "Database simple",
  group: "Databases",
  story: "Top disc lifts and lands",
  color: "#FF8A4C",
  body: "metal",
  size: 1.3,
  simple: "database",
  line: `<path class="s" d="M8 12.5v23.5c0 3.3 7.2 6 16 6s16-2.7 16-6V12.5"/><g data-part="top"><path class="s" d="M8 12.5A16 6 0 0 1 40 12.5A16 6 0 0 1 8 12.5Z"/></g><path d="M8 24.5c0 3.3 7.2 6 16 6s16-2.7 16-6"/>`,
  glyph: `<path class="b" d="M8 12.5v23.5c0 3.3 7.2 6 16 6s16-2.7 16-6V12.5"/><g data-part="top"><path class="gap b" d="M8 12.5A16 6 0 0 1 40 12.5A16 6 0 0 1 8 12.5Z"/><path class="b" d="M8 12.5A16 6 0 0 1 40 12.5A16 6 0 0 1 8 12.5Z"/></g><path class="ko i" d="M8 24.5c0 3.3 7.2 6 16 6s16-2.7 16-6"/>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M8 12.5v23.5c0 3.3 7.2 6 16 6s16-2.7 16-6V12.5" fill="#FF8A4C" stroke="#FF8A4C"/><g data-part="top"><path d="M8 12.5A16 6 0 0 1 40 12.5A16 6 0 0 1 8 12.5Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M8 12.5A16 6 0 0 1 40 12.5A16 6 0 0 1 8 12.5Z" fill="#FF8A4C" stroke="#FF8A4C"/></g><path d="M8 24.5c0 3.3 7.2 6 16 6s16-2.7 16-6" fill="none" stroke="#fff"/></g></svg>`,
  parts: {top: null},
  motion: [{verb: "slide", part: "top", by: [0, -2.6], hold: 160, material: "drawer"}],
};
