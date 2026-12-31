// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "zipper-simple",
  label: "Zipper simple",
  group: "Wear & sew",
  story: "Zips right up",
  color: "#7C8DB5",
  accent: "#FF5263",
  body: "metal",
  size: 0.1,
  simple: "zipper",
  line: `<g data-part="pull"><path class="s" d="M21 32 H27 A4 4 0 0 1 31 36 V39.5 A4 4 0 0 1 27 43.5 H21 A4 4 0 0 1 17 39.5 V36 A4 4 0 0 1 21 32 Z"/><path d="M24 28 V32"/></g><g data-part="teeth"><path d="M14 5.5 H21.8 M14 13.5 H21.8 M14 21.5 H21.8 M26.2 9.5 H34 M26.2 17.5 H34 M26.2 25.5 H34"/></g>`,
  glyph: `<g data-part="pull"><path class="b" d="M21 32 H27 A4 4 0 0 1 31 36 V39.5 A4 4 0 0 1 27 43.5 H21 A4 4 0 0 1 17 39.5 V36 A4 4 0 0 1 21 32 Z"/><path class="i" d="M24 28 V32"/></g><g data-part="teeth"><path class="i" d="M14 5.5 H21.8"/><path class="i" d="M14 13.5 H21.8"/><path class="i" d="M14 21.5 H21.8"/><path class="i" d="M26.2 9.5 H34"/><path class="i" d="M26.2 17.5 H34"/><path class="i" d="M26.2 25.5 H34"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="pull"><path d="M21 32 H27 A4 4 0 0 1 31 36 V39.5 A4 4 0 0 1 27 43.5 H21 A4 4 0 0 1 17 39.5 V36 A4 4 0 0 1 21 32 Z" fill="#7C8DB5" stroke="#7C8DB5"/><path d="M24 28 V32" fill="none" stroke="#7C8DB5"/></g><g data-part="teeth"><path d="M14 5.5 H21.8" fill="none" stroke="#7C8DB5"/><path d="M14 13.5 H21.8" fill="none" stroke="#7C8DB5"/><path d="M14 21.5 H21.8" fill="none" stroke="#7C8DB5"/><path d="M26.2 9.5 H34" fill="none" stroke="#7C8DB5"/><path d="M26.2 17.5 H34" fill="none" stroke="#7C8DB5"/><path d="M26.2 25.5 H34" fill="none" stroke="#7C8DB5"/></g></g></svg>`,
  parts: {pull: null, teeth: null},
  motion: [{verb: "slide", part: "pull", by: [0, -6], hold: 60, sfx: "shutter"}],
};
