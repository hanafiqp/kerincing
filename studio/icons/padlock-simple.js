// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "padlock-simple",
  label: "Padlock simple",
  group: "Office & tech",
  story: "Opens and shuts",
  color: "#F43F5E",
  simple: "padlock",
  line: `<path class="s" d="M14 21 H34 A6 6 0 0 1 40 27 V36 A6 6 0 0 1 34 42 H14 A6 6 0 0 1 8 36 V27 A6 6 0 0 1 14 21 Z"/><g data-part="shackle"><path d="M15 21v-6a9 9 0 0 1 18 0v6"/></g><path d="M24 29.5v4.5"/>`,
  glyph: `<path class="b" d="M14 21 H34 A6 6 0 0 1 40 27 V36 A6 6 0 0 1 34 42 H14 A6 6 0 0 1 8 36 V27 A6 6 0 0 1 14 21 Z"/><g data-part="shackle"><path class="i" d="M15 21v-6a9 9 0 0 1 18 0v6"/></g><path class="ko i" d="M24 29.5v4.5"/>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 21 H34 A6 6 0 0 1 40 27 V36 A6 6 0 0 1 34 42 H14 A6 6 0 0 1 8 36 V27 A6 6 0 0 1 14 21 Z" fill="#F43F5E" stroke="#F43F5E"/><g data-part="shackle"><path d="M15 21v-6a9 9 0 0 1 18 0v6" fill="none" stroke="#F43F5E"/></g><path d="M24 29.5v4.5" fill="none" stroke="#fff"/></g></svg>`,
  parts: {shackle: null},
  motion: [{verb: "open", part: "shackle", hinge: [33, 21], angle: 18, hold: 420, material: "hard"}],
};
