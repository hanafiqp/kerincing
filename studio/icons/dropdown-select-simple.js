// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "dropdown-select-simple",
  label: "Dropdown simple",
  group: "Form controls",
  story: "Menu folds up and drops open again",
  color: "#8B5CF6",
  accent: "#FFC933",
  body: "ui",
  size: 0.9,
  simple: "dropdown-select",
  line: `<g data-part="field"><path class="s" d="M10 5 H38 A5 5 0 0 1 43 10 V15 A5 5 0 0 1 38 20 H10 A5 5 0 0 1 5 15 V10 A5 5 0 0 1 10 5 Z"/><path d="M27.5 11 L31 14.5 L34.5 11"/></g><g data-part="menu"><path d="M6 28 V38 A5 5 0 0 0 11 43 H37 A5 5 0 0 0 42 38 V28 M15 32.5 H33"/></g>`,
  glyph: `<g data-part="field"><path class="b" d="M10 5 H38 A5 5 0 0 1 43 10 V15 A5 5 0 0 1 38 20 H10 A5 5 0 0 1 5 15 V10 A5 5 0 0 1 10 5 Z"/><path class="ko i" d="M27.5 11 L31 14.5 L34.5 11"/></g><g data-part="menu"><path class="i" d="M6 28 V38 A5 5 0 0 0 11 43 H37 A5 5 0 0 0 42 38 V28"/><path class="i" d="M15 32.5 H33"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="field"><path d="M10 5 H38 A5 5 0 0 1 43 10 V15 A5 5 0 0 1 38 20 H10 A5 5 0 0 1 5 15 V10 A5 5 0 0 1 10 5 Z" fill="#8B5CF6" stroke="#8B5CF6"/><path d="M27.5 11 L31 14.5 L34.5 11" fill="none" stroke="#fff"/></g><g data-part="menu"><path d="M6 28 V38 A5 5 0 0 0 11 43 H37 A5 5 0 0 0 42 38 V28" fill="none" stroke="#8B5CF6"/><path d="M15 32.5 H33" fill="none" stroke="#8B5CF6"/></g></g></svg>`,
  parts: {field: null, menu: null},
  motion: [{verb: "press", part: "field", depth: 1, sfx: "stepdown"}, {verb: "open", part: "menu", hinge: [24, 17], mode: "fold", axis: "y", fold: 0, hold: 200, delay: 40, sfx: "none"}],
};
