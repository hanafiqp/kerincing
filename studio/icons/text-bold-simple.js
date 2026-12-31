// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "text-bold-simple",
  label: "Bold simple",
  group: "Text format",
  story: "The B swells bold with a thump",
  color: "#E0457B",
  simple: "text-bold",
  line: `<g data-part="letter"><path class="liq" d="M14 8 H25 A8 8 0 0 1 25 24 H14 Z M14 24 H27 A8 8 0 0 1 27 40 H14 Z"/></g>`,
  glyph: `<g data-part="letter"><path class="i o" d="M14 8 H25 A8 8 0 0 1 25 24 H14 Z"/><path class="i o" d="M14 24 H27 A8 8 0 0 1 27 40 H14 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="letter"><path d="M14 8 H25 A8 8 0 0 1 25 24 H14 Z" fill="none" stroke="#E0457B" stroke-width="4.8"/><path d="M14 24 H27 A8 8 0 0 1 27 40 H14 Z" fill="none" stroke="#E0457B" stroke-width="4.8"/></g></g></svg>`,
  parts: {letter: null},
  motion: [{verb: "pop", part: "letter", scale: 1.2, origin: "50% 100%", tone: "beat", sfx: "stamp"}],
};
