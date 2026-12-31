// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "layout-columns-simple",
  label: "Columns simple",
  group: "Layout",
  story: "Middle column widens, then all even out",
  color: "#FF5D7E",
  accent: "#FFD166",
  body: "ui",
  size: 1.1,
  simple: "layout-columns",
  line: `<g data-part="two"><path class="s" d="M17.67 7 H30.33 V41 H17.67 V7 Z"/></g><g data-part="three"><path class="s" d="M30.33 7 H38 A5 5 0 0 1 43 12 V36 A5 5 0 0 1 38 41 H30.33 V7 Z"/></g><g data-part="one"><path class="s" d="M10 7 H17.67 V41 H10 A5 5 0 0 1 5 36 V12 A5 5 0 0 1 10 7 Z"/></g>`,
  glyph: `<g data-part="two"><path class="b" d="M17.67 7 H30.33 V41 H17.67 V7 Z"/></g><g data-part="three"><path class="gap b" d="M30.33 7 H38 A5 5 0 0 1 43 12 V36 A5 5 0 0 1 38 41 H30.33 V7 Z"/><path class="b" d="M30.33 7 H38 A5 5 0 0 1 43 12 V36 A5 5 0 0 1 38 41 H30.33 V7 Z"/></g><g data-part="one"><path class="gap b" d="M10 7 H17.67 V41 H10 A5 5 0 0 1 5 36 V12 A5 5 0 0 1 10 7 Z"/><path class="b" d="M10 7 H17.67 V41 H10 A5 5 0 0 1 5 36 V12 A5 5 0 0 1 10 7 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="two"><path d="M17.67 7 H30.33 V41 H17.67 V7 Z" fill="#FF5D7E" stroke="#FF5D7E"/></g><g data-part="three"><path d="M30.33 7 H38 A5 5 0 0 1 43 12 V36 A5 5 0 0 1 38 41 H30.33 V7 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M30.33 7 H38 A5 5 0 0 1 43 12 V36 A5 5 0 0 1 38 41 H30.33 V7 Z" fill="#FF5D7E" stroke="#FF5D7E"/></g><g data-part="one"><path d="M10 7 H17.67 V41 H10 A5 5 0 0 1 5 36 V12 A5 5 0 0 1 10 7 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M10 7 H17.67 V41 H10 A5 5 0 0 1 5 36 V12 A5 5 0 0 1 10 7 Z" fill="#FF5D7E" stroke="#FF5D7E"/></g></g></svg>`,
  parts: {two: null, three: null, one: null},
  motion: [{verb: "open", part: "two", hinge: [24, 24], mode: "fold", axis: "x", fold: 1.7, hold: 240, sfx: "rows"}, {verb: "open", part: "one", hinge: [5, 24], mode: "fold", axis: "x", fold: 0.65, hold: 240, sfx: "none"}, {verb: "open", part: "three", hinge: [43, 24], mode: "fold", axis: "x", fold: 0.65, hold: 240, sfx: "none"}],
};
