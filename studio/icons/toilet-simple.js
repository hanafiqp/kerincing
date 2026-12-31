// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "toilet-simple",
  label: "Toilet simple",
  group: "Room",
  story: "Opens and shuts",
  color: "#7A86E0",
  simple: "toilet",
  line: `<path class="s" d="M41 24 C41 31.5 36.5 36 29.5 36.5 L31.5 43 H14 L15.5 36 C12 33.5 10 29.5 10 24 H21"/><path d="M10 24 V8.5 A3 3 0 0 1 13 5.5 H18 A3 3 0 0 1 21 8.5 V24"/><g data-part="lid"><path d="M21 24 H41"/></g>`,
  glyph: `<path class="b" d="M41 24 C41 31.5 36.5 36 29.5 36.5 L31.5 43 H14 L15.5 36 C12 33.5 10 29.5 10 24 H21"/><path class="i" d="M10 24 V8.5 A3 3 0 0 1 13 5.5 H18 A3 3 0 0 1 21 8.5 V24"/><g data-part="lid"><path class="i" d="M21 24 H41"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M41 24 C41 31.5 36.5 36 29.5 36.5 L31.5 43 H14 L15.5 36 C12 33.5 10 29.5 10 24 H21" fill="#7A86E0" stroke="#7A86E0"/><path d="M10 24 V8.5 A3 3 0 0 1 13 5.5 H18 A3 3 0 0 1 21 8.5 V24" fill="none" stroke="#7A86E0"/><g data-part="lid"><path d="M21 24 H41" fill="none" stroke="#7A86E0"/></g></g></svg>`,
  parts: {lid: null},
  motion: [{verb: "open", part: "lid", hinge: [21, 24], angle: -68, hold: 900, material: "hard"}],
};
