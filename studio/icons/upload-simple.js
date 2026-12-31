// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "upload-simple",
  label: "Upload simple",
  group: "Interface",
  story: "Tray springs, arrow shoots up",
  color: "#5B6CFF",
  simple: "upload",
  line: `<g data-part="arrow"><path class="liq" d="M24 31V7 M14.5 16.5 24 7l9.5 9.5"/></g><g data-part="tray"><path class="liq" d="M7 29v6.5A6.5 6.5 0 0 0 13.5 42h21a6.5 6.5 0 0 0 6.5-6.5V29"/></g>`,
  glyph: `<g data-part="arrow"><path class="i o" d="M24 31V7"/><path class="i o" d="M14.5 16.5 24 7l9.5 9.5"/></g><g data-part="tray"><path class="i o" d="M7 29v6.5A6.5 6.5 0 0 0 13.5 42h21a6.5 6.5 0 0 0 6.5-6.5V29"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="arrow"><path d="M24 31V7" fill="none" stroke="#5B6CFF" stroke-width="4.8"/><path d="M14.5 16.5 24 7l9.5 9.5" fill="none" stroke="#5B6CFF" stroke-width="4.8"/></g><g data-part="tray"><path d="M7 29v6.5A6.5 6.5 0 0 0 13.5 42h21a6.5 6.5 0 0 0 6.5-6.5V29" fill="none" stroke="#5B6CFF" stroke-width="4.8"/></g></g></svg>`,
  parts: {arrow: null, tray: null},
  motion: [{verb: "press", part: "tray", depth: 1.4, sfx: "sent"}, {verb: "slide", part: "arrow", by: [0, -2.8], hold: 260, delay: 70, sfx: "none"}],
};
