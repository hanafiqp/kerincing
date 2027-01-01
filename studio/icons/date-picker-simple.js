// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "date-picker-simple",
  label: "Date picker simple",
  group: "Form controls",
  story: "Picked day hops along the week",
  color: "#4C7DFF",
  accent: "#FFC933",
  body: "ui",
  size: 0.85,
  simple: "date-picker",
  line: `<path class="s" d="M10 5.5 H38 A5 5 0 0 1 43 10.5 V38.5 A5 5 0 0 1 38 43.5 H10 A5 5 0 0 1 5 38.5 V10.5 A5 5 0 0 1 10 5.5 Z"/><g data-part="pick"><path class="s ac" d="M20.5 28.5 H27.5 V35.5 H20.5 Z"/></g><path d="M5 21 H43"/><g data-part="prev"><path d="M16 9.7 L12.5 13.2 L16 16.7"/></g><g data-part="next"><path d="M32 9.7 L35.5 13.2 L32 16.7"/></g>`,
  glyph: `<path class="b" d="M10 5.5 H38 A5 5 0 0 1 43 10.5 V38.5 A5 5 0 0 1 38 43.5 H10 A5 5 0 0 1 5 38.5 V10.5 A5 5 0 0 1 10 5.5 Z"/><g data-part="prev"><path class="ko i" d="M16 9.7 L12.5 13.2 L16 16.7"/></g><g data-part="next"><path class="ko i" d="M32 9.7 L35.5 13.2 L32 16.7"/></g><g data-part="pick"><path class="ko b" d="M20.5 28.5 H27.5 V35.5 H20.5 Z"/></g><path class="ko i" d="M5 21 H43"/>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M10 5.5 H38 A5 5 0 0 1 43 10.5 V38.5 A5 5 0 0 1 38 43.5 H10 A5 5 0 0 1 5 38.5 V10.5 A5 5 0 0 1 10 5.5 Z" fill="#4C7DFF" stroke="#4C7DFF"/><g data-part="prev"><path d="M16 9.7 L12.5 13.2 L16 16.7" fill="none" stroke="#fff"/></g><g data-part="next"><path d="M32 9.7 L35.5 13.2 L32 16.7" fill="none" stroke="#fff"/></g><g data-part="pick"><path d="M20.5 28.5 H27.5 V35.5 H20.5 Z" fill="#fff" stroke="#fff"/></g><path d="M5 21 H43" fill="none" stroke="#fff"/></g></svg>`,
  parts: {pick: null, prev: null, next: null},
  motion: [{verb: "press", part: "next", depth: 1, sfx: "step"}, {verb: "slide", part: "pick", by: [15.3, 0], hold: 320, material: "switch", delay: 60, sfx: "none"}],
};
