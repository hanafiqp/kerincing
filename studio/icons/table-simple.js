// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "table-simple",
  label: "Table simple",
  group: "Databases",
  story: "Lights up",
  color: "#3B82F6",
  body: "ui",
  size: 1,
  simple: "table",
  line: `<path class="s" d="M10 7 H38 A5 5 0 0 1 43 12 V36 A5 5 0 0 1 38 41 H10 A5 5 0 0 1 5 36 V12 A5 5 0 0 1 10 7 Z"/><path d="M18 18 V41"/><g data-part="r1"><path d="M5 18 H43"/></g><g data-part="r2"><path d="M5 29.5 H43"/></g>`,
  glyph: `<path class="b" d="M10 7 H38 A5 5 0 0 1 43 12 V36 A5 5 0 0 1 38 41 H10 A5 5 0 0 1 5 36 V12 A5 5 0 0 1 10 7 Z"/><g data-part="r1"><path class="ko i" d="M5 18 H43"/></g><g data-part="r2"><path class="ko i" d="M5 29.5 H43"/></g><path class="ko i" d="M18 18 V41"/>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M10 7 H38 A5 5 0 0 1 43 12 V36 A5 5 0 0 1 38 41 H10 A5 5 0 0 1 5 36 V12 A5 5 0 0 1 10 7 Z" fill="#3B82F6" stroke="#3B82F6"/><g data-part="r1"><path d="M5 18 H43" fill="none" stroke="#fff"/></g><g data-part="r2"><path d="M5 29.5 H43" fill="none" stroke="#fff"/></g><path d="M18 18 V41" fill="none" stroke="#fff"/></g></svg>`,
  parts: {r1: null, r2: null},
  motion: [{verb: "light", glow: "r1", hold: 260, tone: "none", sfx: "beep"}, {verb: "light", glow: "r2", hold: 260, tone: "none", sfx: "none", delay: 220}],
};
