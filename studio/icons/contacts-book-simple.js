// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "contacts-book-simple",
  label: "Contacts book simple",
  group: "Communication",
  story: "Cover swings open on the contact pages",
  color: "#F472B6",
  accent: "#60A5FA",
  simple: "contacts-book",
  line: `<g data-part="cover"><path class="s" d="M14 4.5 H37 A5 5 0 0 1 42 9.5 V38.5 A5 5 0 0 1 37 43.5 H14 A5 5 0 0 1 9 38.5 V9.5 A5 5 0 0 1 14 4.5 Z"/><path class="s lt" d="M30.1 18 A4.6 4.6 0 0 1 25.5 22.6 A4.6 4.6 0 0 1 20.9 18 A4.6 4.6 0 0 1 25.5 13.4 A4.6 4.6 0 0 1 30.1 18 Z"/><path d="M17 34 C17.8 29.6 21 27.8 25.5 27.8 S33.2 29.6 34 34"/></g><g data-part="inside"><path d="M4.5 15 H9 M4.5 33 H9"/></g>`,
  glyph: `<g data-part="cover"><path class="b" d="M14 4.5 H37 A5 5 0 0 1 42 9.5 V38.5 A5 5 0 0 1 37 43.5 H14 A5 5 0 0 1 9 38.5 V9.5 A5 5 0 0 1 14 4.5 Z"/><path class="ko i" d="M30.1 18 A4.6 4.6 0 0 1 25.5 22.6 A4.6 4.6 0 0 1 20.9 18 A4.6 4.6 0 0 1 25.5 13.4 A4.6 4.6 0 0 1 30.1 18 Z"/><path class="ko i" d="M17 34 C17.8 29.6 21 27.8 25.5 27.8 S33.2 29.6 34 34"/></g><g data-part="inside"><path class="i" d="M4.5 15 H9"/><path class="i" d="M4.5 33 H9"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="cover"><path d="M14 4.5 H37 A5 5 0 0 1 42 9.5 V38.5 A5 5 0 0 1 37 43.5 H14 A5 5 0 0 1 9 38.5 V9.5 A5 5 0 0 1 14 4.5 Z" fill="#F472B6" stroke="#F472B6"/><path d="M30.1 18 A4.6 4.6 0 0 1 25.5 22.6 A4.6 4.6 0 0 1 20.9 18 A4.6 4.6 0 0 1 25.5 13.4 A4.6 4.6 0 0 1 30.1 18 Z" fill="none" stroke="#fff"/><path d="M17 34 C17.8 29.6 21 27.8 25.5 27.8 S33.2 29.6 34 34" fill="none" stroke="#fff"/></g><g data-part="inside"><path d="M4.5 15 H9" fill="none" stroke="#F472B6"/><path d="M4.5 33 H9" fill="none" stroke="#F472B6"/></g></g></svg>`,
  parts: {cover: null, inside: null},
  motion: [{verb: "open", part: "cover", hinge: [12, 24], mode: "fold", axis: "x", fold: -0.28, back: "inside", hold: 650, material: "paper"}],
};
