// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "bar-chart-simple",
  label: "Bar chart simple",
  group: "Payments",
  story: "Folds and springs back",
  color: "#3B82F6",
  simple: "bar-chart",
  line: `<g data-part="bar2"><path class="s" d="M22.5 6 H25.5 A3 3 0 0 1 28.5 9 V39 A3 3 0 0 1 25.5 42 H22.5 A3 3 0 0 1 19.5 39 V9 A3 3 0 0 1 22.5 6 Z"/></g><g data-part="bar3"><path class="s" d="M37 16 H40 A3 3 0 0 1 43 19 V39 A3 3 0 0 1 40 42 H37 A3 3 0 0 1 34 39 V19 A3 3 0 0 1 37 16 Z"/></g><g data-part="bar1"><path class="s" d="M8 25 H11 A3 3 0 0 1 14 28 V39 A3 3 0 0 1 11 42 H8 A3 3 0 0 1 5 39 V28 A3 3 0 0 1 8 25 Z"/></g>`,
  glyph: `<g data-part="bar2"><path class="b" d="M22.5 6 H25.5 A3 3 0 0 1 28.5 9 V39 A3 3 0 0 1 25.5 42 H22.5 A3 3 0 0 1 19.5 39 V9 A3 3 0 0 1 22.5 6 Z"/></g><g data-part="bar3"><path class="b" d="M37 16 H40 A3 3 0 0 1 43 19 V39 A3 3 0 0 1 40 42 H37 A3 3 0 0 1 34 39 V19 A3 3 0 0 1 37 16 Z"/></g><g data-part="bar1"><path class="b" d="M8 25 H11 A3 3 0 0 1 14 28 V39 A3 3 0 0 1 11 42 H8 A3 3 0 0 1 5 39 V28 A3 3 0 0 1 8 25 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="bar2"><path d="M22.5 6 H25.5 A3 3 0 0 1 28.5 9 V39 A3 3 0 0 1 25.5 42 H22.5 A3 3 0 0 1 19.5 39 V9 A3 3 0 0 1 22.5 6 Z" fill="#3B82F6" stroke="#3B82F6"/></g><g data-part="bar3"><path d="M37 16 H40 A3 3 0 0 1 43 19 V39 A3 3 0 0 1 40 42 H37 A3 3 0 0 1 34 39 V19 A3 3 0 0 1 37 16 Z" fill="#3B82F6" stroke="#3B82F6"/></g><g data-part="bar1"><path d="M8 25 H11 A3 3 0 0 1 14 28 V39 A3 3 0 0 1 11 42 H8 A3 3 0 0 1 5 39 V28 A3 3 0 0 1 8 25 Z" fill="#3B82F6" stroke="#3B82F6"/></g></g></svg>`,
  parts: {bar2: null, bar3: null, bar1: null},
  motion: [{verb: "open", part: "bar1", hinge: [24, 42], mode: "fold", fold: 0.6, hold: 40, delay: 0, sfx: "boot"}, {verb: "open", part: "bar2", hinge: [24, 42], mode: "fold", fold: 0.6, hold: 40, delay: 130, sfx: "none"}, {verb: "open", part: "bar3", hinge: [24, 42], mode: "fold", fold: 0.6, hold: 40, delay: 260, sfx: "none"}],
};
