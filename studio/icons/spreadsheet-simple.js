// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "spreadsheet-simple",
  label: "Spreadsheet simple",
  group: "Files & documents",
  story: "Cells fill in one by one",
  color: "#37B24D",
  simple: "spreadsheet",
  line: `<g data-part="c1"><path class="s" d="M10 6 H38 A5 5 0 0 1 43 11 V37 A5 5 0 0 1 38 42 H10 A5 5 0 0 1 5 37 V11 A5 5 0 0 1 10 6 Z"/></g><g data-part="c2"><path d="M5 18 H43 M5 30 H43"/></g><g data-part="c3"><path d="M18 6 V42"/></g>`,
  glyph: `<g data-part="c1"><path class="b" d="M10 6 H38 A5 5 0 0 1 43 11 V37 A5 5 0 0 1 38 42 H10 A5 5 0 0 1 5 37 V11 A5 5 0 0 1 10 6 Z"/></g><g data-part="c2"><path class="ko i" d="M5 18 H43"/><path class="ko i" d="M5 30 H43"/></g><g data-part="c3"><path class="ko i" d="M18 6 V42"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="c1"><path d="M10 6 H38 A5 5 0 0 1 43 11 V37 A5 5 0 0 1 38 42 H10 A5 5 0 0 1 5 37 V11 A5 5 0 0 1 10 6 Z" fill="#37B24D" stroke="#37B24D"/></g><g data-part="c2"><path d="M5 18 H43" fill="none" stroke="#fff"/><path d="M5 30 H43" fill="none" stroke="#fff"/></g><g data-part="c3"><path d="M18 6 V42" fill="none" stroke="#fff"/></g></g></svg>`,
  parts: {c1: null, c2: null, c3: null},
  motion: [{verb: "light", sequence: ["c1", "c2", "c3"], fill: true, hold: 500, tone: "none", sfx: "typing"}],
};
