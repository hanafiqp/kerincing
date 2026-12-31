// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "loader-spinner-simple",
  label: "Loader simple",
  group: "Cursors & actions",
  story: "Ring whirls round while you wait",
  color: "#5B6CFF",
  body: "ui",
  size: 0.9,
  simple: "loader-spinner",
  line: `<g data-part="ring"><path class="liq" d="M24 6a18 18 0 1 1-18 18"/></g>`,
  glyph: `<g data-part="ring"><path class="i o" d="M24 6a18 18 0 1 1-18 18"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="ring"><path d="M24 6a18 18 0 1 1-18 18" fill="none" stroke="#5B6CFF" stroke-width="4.8"/></g></g></svg>`,
  parts: {ring: null},
  motion: [{verb: "spin", part: "ring", pivot: [24, 24], turns: 2, duration: 1300, sound: "whoosh", sfx: "loop"}],
};
