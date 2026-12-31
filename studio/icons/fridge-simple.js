// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "fridge-simple",
  label: "Fridge simple",
  group: "Food & drink",
  story: "Folds and springs back",
  color: "#3FC1E3",
  body: "metal",
  size: 2.6,
  simple: "fridge",
  line: `<g data-part="door"><path class="s" d="M15 4.5 H33 A5 5 0 0 1 38 9.5 V38.5 A5 5 0 0 1 33 43.5 H15 A5 5 0 0 1 10 38.5 V9.5 A5 5 0 0 1 15 4.5 Z"/><path d="M10 18.5 H38 M17.5 11 V12 M17.5 26 V32"/></g>`,
  glyph: `<g data-part="door"><path class="b" d="M15 4.5 H33 A5 5 0 0 1 38 9.5 V38.5 A5 5 0 0 1 33 43.5 H15 A5 5 0 0 1 10 38.5 V9.5 A5 5 0 0 1 15 4.5 Z"/><path class="ko i" d="M10 18.5 H38"/><path class="ko i" d="M17.5 11 V12"/><path class="ko i" d="M17.5 26 V32"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="door"><path d="M15 4.5 H33 A5 5 0 0 1 38 9.5 V38.5 A5 5 0 0 1 33 43.5 H15 A5 5 0 0 1 10 38.5 V9.5 A5 5 0 0 1 15 4.5 Z" fill="#3FC1E3" stroke="#3FC1E3"/><path d="M10 18.5 H38" fill="none" stroke="#fff"/><path d="M17.5 11 V12" fill="none" stroke="#fff"/><path d="M17.5 26 V32" fill="none" stroke="#fff"/></g></g></svg>`,
  parts: {door: null},
  motion: [{verb: "open", part: "door", hinge: [10, 24], mode: "fold", axis: "x", fold: 0.65, hold: 600, material: "soft"}],
};
