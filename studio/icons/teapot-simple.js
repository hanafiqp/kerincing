// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "teapot-simple",
  label: "Teapot simple",
  group: "Food & drink",
  story: "Pot tilts, tea pours, glass fills",
  color: "#17A897",
  accent: "#cf7d3e",
  simple: "teapot",
  line: `<g data-part="pot"><path class="s" d="M13 19 H33 C36.5 22.5 38 28 36.5 34 A8 8 0 0 1 29 40.5 H17 A8 8 0 0 1 9.5 34 C8 28 9.5 22.5 13 19 Z"/><path d="M37.3 30 C42 29 39.5 20.5 44 18.5 M9 33.5 C2.8 33 2.8 23.5 10.3 23"/><circle class="pt" cx="23" cy="11.5" r="3"/></g>`,
  glyph: `<g data-part="pot"><path class="b" d="M13 19 H33 C36.5 22.5 38 28 36.5 34 A8 8 0 0 1 29 40.5 H17 A8 8 0 0 1 9.5 34 C8 28 9.5 22.5 13 19 Z"/><path class="i" d="M37.3 30 C42 29 39.5 20.5 44 18.5"/><path class="i" d="M9 33.5 C2.8 33 2.8 23.5 10.3 23"/><circle class="pt" cx="23" cy="11.5" r="3"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="pot"><path d="M13 19 H33 C36.5 22.5 38 28 36.5 34 A8 8 0 0 1 29 40.5 H17 A8 8 0 0 1 9.5 34 C8 28 9.5 22.5 13 19 Z" fill="#17A897" stroke="#17A897"/><path d="M37.3 30 C42 29 39.5 20.5 44 18.5" fill="none" stroke="#17A897"/><path d="M9 33.5 C2.8 33 2.8 23.5 10.3 23" fill="none" stroke="#17A897"/><circle cx="23" cy="11.5" r="3" fill="#17A897"/></g></g></svg>`,
  parts: {pot: null},
  motion: [{verb: "pour", part: "pot", pivot: [19, 30], angle: 40, hold: 800}],
};
