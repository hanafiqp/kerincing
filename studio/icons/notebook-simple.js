// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "notebook-simple",
  label: "Notebook simple",
  group: "Office & tech",
  story: "Cover flips open over the spiral",
  color: "#C98A55",
  simple: "notebook",
  line: `<g data-part="cover"><path class="s" d="M16 6 H34 A6 6 0 0 1 40 12 V36 A6 6 0 0 1 34 42 H16 A6 6 0 0 1 10 36 V12 A6 6 0 0 1 16 6 Z"/><path d="M21 16h10 M21 24h10"/></g><path d="M6 15h7 M6 24h7 M6 33h7"/>`,
  glyph: `<g data-part="cover"><path class="b" d="M16 6 H34 A6 6 0 0 1 40 12 V36 A6 6 0 0 1 34 42 H16 A6 6 0 0 1 10 36 V12 A6 6 0 0 1 16 6 Z"/><path class="ko i" d="M21 16h10"/><path class="ko i" d="M21 24h10"/></g><path class="i" d="M6 15 L10 15"/><path class="i" d="M6 24 L10 24"/><path class="i" d="M6 33 L10 33"/><path class="ko i" d="M10 15 L13 15"/><path class="ko i" d="M10 24 L13 24"/><path class="ko i" d="M10 33 L13 33"/>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="cover"><path d="M16 6 H34 A6 6 0 0 1 40 12 V36 A6 6 0 0 1 34 42 H16 A6 6 0 0 1 10 36 V12 A6 6 0 0 1 16 6 Z" fill="#C98A55" stroke="#C98A55"/><path d="M21 16h10" fill="none" stroke="#fff"/><path d="M21 24h10" fill="none" stroke="#fff"/></g><path d="M6 15 L10 15" fill="none" stroke="#C98A55"/><path d="M6 24 L10 24" fill="none" stroke="#C98A55"/><path d="M6 33 L10 33" fill="none" stroke="#C98A55"/><path d="M10 15 L13 15" fill="none" stroke="#fff"/><path d="M10 24 L13 24" fill="none" stroke="#fff"/><path d="M10 33 L13 33" fill="none" stroke="#fff"/></g></svg>`,
  parts: {cover: null},
  motion: [{verb: "open", part: "cover", hinge: [10, 24], mode: "fold", axis: "x", fold: 0.65, hold: 320, material: "paper"}],
};
