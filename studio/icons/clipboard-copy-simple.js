// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "clipboard-copy-simple",
  label: "Clipboard copy simple",
  group: "Desk & paper",
  story: "Taken along",
  color: "#3F9BFF",
  accent: "#FF8A3D",
  body: "paper",
  size: 0.4,
  simple: "clipboard-copy",
  line: `<g data-part="all"><g data-part="board"><path class="s" d="M11 14 H10 A5 5 0 0 0 5 19 V38.5 A5 5 0 0 0 10 43.5 H27 A5 5 0 0 0 32 38.5 V19 A5 5 0 0 0 27 14 H26"/></g><g data-part="clip"><path class="s" d="M14 9.5 H23 A3 3 0 0 1 26 12.5 V15.5 A3 3 0 0 1 23 18.5 H14 A3 3 0 0 1 11 15.5 V12.5 A3 3 0 0 1 14 9.5 Z"/></g><path d="M33 4.5 H38 A5 5 0 0 1 43 9.5 V32"/></g>`,
  glyph: `<g data-part="all"><g data-part="board"><path class="b" d="M11 14 H10 A5 5 0 0 0 5 19 V38.5 A5 5 0 0 0 10 43.5 H27 A5 5 0 0 0 32 38.5 V19 A5 5 0 0 0 27 14 H26"/></g><g data-part="clip"><path class="gap b" d="M14 9.5 H23 A3 3 0 0 1 26 12.5 V15.5 A3 3 0 0 1 23 18.5 H14 A3 3 0 0 1 11 15.5 V12.5 A3 3 0 0 1 14 9.5 Z"/><path class="b" d="M14 9.5 H23 A3 3 0 0 1 26 12.5 V15.5 A3 3 0 0 1 23 18.5 H14 A3 3 0 0 1 11 15.5 V12.5 A3 3 0 0 1 14 9.5 Z"/></g><path class="i" d="M33 4.5 H38 A5 5 0 0 1 43 9.5 V32"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="all"><g data-part="board"><path d="M11 14 H10 A5 5 0 0 0 5 19 V38.5 A5 5 0 0 0 10 43.5 H27 A5 5 0 0 0 32 38.5 V19 A5 5 0 0 0 27 14 H26" fill="#3F9BFF" stroke="#3F9BFF"/></g><g data-part="clip"><path d="M14 9.5 H23 A3 3 0 0 1 26 12.5 V15.5 A3 3 0 0 1 23 18.5 H14 A3 3 0 0 1 11 15.5 V12.5 A3 3 0 0 1 14 9.5 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M14 9.5 H23 A3 3 0 0 1 26 12.5 V15.5 A3 3 0 0 1 23 18.5 H14 A3 3 0 0 1 11 15.5 V12.5 A3 3 0 0 1 14 9.5 Z" fill="#3F9BFF" stroke="#3F9BFF"/></g><path d="M33 4.5 H38 A5 5 0 0 1 43 9.5 V32" fill="none" stroke="#3F9BFF"/></g></g></svg>`,
  parts: {all: null, board: "all", clip: "all"},
  motion: [{verb: "press", part: "all", depth: 2, sfx: "add"}],
};
