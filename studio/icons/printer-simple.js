// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "printer-simple",
  label: "Printer simple",
  group: "Front desk",
  story: "Folds and springs back",
  color: "#EE5B87",
  simple: "printer",
  line: `<path class="s" d="M14 35h-3a5 5 0 0 1-5-5v-8a5 5 0 0 1 5-5h26a5 5 0 0 1 5 5v8a5 5 0 0 1-5 5h-3"/><g data-part="page"><path class="s" d="M17 28 H31 A3 3 0 0 1 34 31 V39 A3 3 0 0 1 31 42 H17 A3 3 0 0 1 14 39 V31 A3 3 0 0 1 17 28 Z"/></g><path d="M14 17V6h20v11"/>`,
  glyph: `<path class="b" d="M14 35h-3a5 5 0 0 1-5-5v-8a5 5 0 0 1 5-5h26a5 5 0 0 1 5 5v8a5 5 0 0 1-5 5h-3"/><g data-part="page"><path class="gap b" d="M17 28 H31 A3 3 0 0 1 34 31 V39 A3 3 0 0 1 31 42 H17 A3 3 0 0 1 14 39 V31 A3 3 0 0 1 17 28 Z"/><path class="b" d="M17 28 H31 A3 3 0 0 1 34 31 V39 A3 3 0 0 1 31 42 H17 A3 3 0 0 1 14 39 V31 A3 3 0 0 1 17 28 Z"/></g><path class="i" d="M14 17V6h20v11"/>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 35h-3a5 5 0 0 1-5-5v-8a5 5 0 0 1 5-5h26a5 5 0 0 1 5 5v8a5 5 0 0 1-5 5h-3" fill="#EE5B87" stroke="#EE5B87"/><g data-part="page"><path d="M17 28 H31 A3 3 0 0 1 34 31 V39 A3 3 0 0 1 31 42 H17 A3 3 0 0 1 14 39 V31 A3 3 0 0 1 17 28 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M17 28 H31 A3 3 0 0 1 34 31 V39 A3 3 0 0 1 31 42 H17 A3 3 0 0 1 14 39 V31 A3 3 0 0 1 17 28 Z" fill="#EE5B87" stroke="#EE5B87"/></g><path d="M14 17V6h20v11" fill="none" stroke="#EE5B87"/></g></svg>`,
  parts: {page: null},
  motion: [{verb: "open", part: "page", hinge: [24, 28], mode: "fold", fold: 0.5, hold: 260, material: "paper"}],
};
