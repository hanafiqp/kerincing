// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "newsletter-simple",
  label: "Newsletter simple",
  group: "Communication",
  story: "This week's issue slides out, rustling",
  color: "#F43F5E",
  accent: "#FFC940",
  simple: "newsletter",
  line: `<path class="s" d="M5 21 V38 A5 5 0 0 0 10 43 H38 A5 5 0 0 0 43 38 V21 L24 34 Z"/><g data-part="sheet"><path d="M12.5 18 V9.5 A5 5 0 0 1 17.5 4.5 H30.5 A5 5 0 0 1 35.5 9.5 V18 M20 13 H28 M20 21 H28"/></g>`,
  glyph: `<path class="b" d="M5 21 V38 A5 5 0 0 0 10 43 H38 A5 5 0 0 0 43 38 V21 L24 34 Z"/><g data-part="sheet"><path class="i" d="M12.5 18 V9.5 A5 5 0 0 1 17.5 4.5 H30.5 A5 5 0 0 1 35.5 9.5 V18"/><path class="i" d="M20 13 H28"/><path class="i" d="M20 21 H28"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 21 V38 A5 5 0 0 0 10 43 H38 A5 5 0 0 0 43 38 V21 L24 34 Z" fill="#F43F5E" stroke="#F43F5E"/><g data-part="sheet"><path d="M12.5 18 V9.5 A5 5 0 0 1 17.5 4.5 H30.5 A5 5 0 0 1 35.5 9.5 V18" fill="none" stroke="#F43F5E"/><path d="M20 13 H28" fill="none" stroke="#F43F5E"/><path d="M20 21 H28" fill="none" stroke="#F43F5E"/></g></g></svg>`,
  parts: {sheet: null},
  motion: [{verb: "slide", sfx: "rustle", part: "sheet", by: [0, -6], hold: 650, material: "none"}],
};
