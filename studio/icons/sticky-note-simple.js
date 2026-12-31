// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "sticky-note-simple",
  label: "Sticky note simple",
  group: "Basic documents",
  story: "Peels up and sticks back down",
  color: "#FFBE2E",
  body: "paper",
  size: 0.5,
  simple: "sticky-note",
  line: `<g data-part="note"><path class="s" d="M28 42 H11.5 A5 5 0 0 1 6.5 37 V11 A5 5 0 0 1 11.5 6 H36.5 A5 5 0 0 1 41.5 11 V28.5 Z"/><path d="M28 42 V33.5 A5 5 0 0 1 33 28.5 H41.5"/></g>`,
  glyph: `<g data-part="note"><path class="b" d="M28 42 H11.5 A5 5 0 0 1 6.5 37 V11 A5 5 0 0 1 11.5 6 H36.5 A5 5 0 0 1 41.5 11 V28.5 Z"/><path class="ko i" d="M28 42 V33.5 A5 5 0 0 1 33 28.5 H41.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="note"><path d="M28 42 H11.5 A5 5 0 0 1 6.5 37 V11 A5 5 0 0 1 11.5 6 H36.5 A5 5 0 0 1 41.5 11 V28.5 Z" fill="#FFBE2E" stroke="#FFBE2E"/><path d="M28 42 V33.5 A5 5 0 0 1 33 28.5 H41.5" fill="none" stroke="#fff"/></g></g></svg>`,
  parts: {note: null},
  motion: [{verb: "open", part: "note", hinge: [24, 6], mode: "fold", fold: 0.86, hold: 60, material: "paper"}],
};
