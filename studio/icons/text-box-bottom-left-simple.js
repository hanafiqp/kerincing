// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "text-box-bottom-left-simple",
  label: "Text box bottom left simple",
  group: "Align & justify",
  story: "Text moves to the bottom left",
  color: "#3F9BFF",
  accent: "#FFC04D",
  body: "ui",
  size: 0.8,
  simple: "text-box-bottom-left",
  line: `<g data-part="box"><path class="s" d="M11 4 H37 A7 7 0 0 1 44 11 V37 A7 7 0 0 1 37 44 H11 A7 7 0 0 1 4 37 V11 A7 7 0 0 1 11 4 Z"/></g><g data-part="text"><path d="M26.7 30.2 L11.3 30.2"/><path d="M20.7 37 L11.3 37"/></g>`,
  glyph: `<g data-part="box"><path class="b" d="M11 4 H37 A7 7 0 0 1 44 11 V37 A7 7 0 0 1 37 44 H11 A7 7 0 0 1 4 37 V11 A7 7 0 0 1 11 4 Z"/></g><g data-part="text"><path class="ko i" d="M26.7 30.2 L11.3 30.2"/><path class="ko i" d="M20.7 37 L11.3 37"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="box"><path d="M11 4 H37 A7 7 0 0 1 44 11 V37 A7 7 0 0 1 37 44 H11 A7 7 0 0 1 4 37 V11 A7 7 0 0 1 11 4 Z" fill="#3F9BFF" stroke="#3F9BFF"/></g><g data-part="text"><path d="M26.7 30.2 L11.3 30.2" fill="none" stroke="#fff"/><path d="M20.7 37 L11.3 37" fill="none" stroke="#fff"/></g></g></svg>`,
  parts: {box: null, text: null},
  motion: [{verb: "slide", part: "text", by: [-2, 2], hold: 100, sfx: "latch"}],
};
