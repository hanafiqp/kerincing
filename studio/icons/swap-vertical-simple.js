// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "swap-vertical-simple",
  label: "Swap simple",
  group: "Arrows & navigation",
  story: "Up and down arrows slide past each other",
  color: "#2F9BFF",
  simple: "swap-vertical",
  line: `<g data-part="up"><path class="liq" d="M14 8.41 L14 35.7 M21.63 15.44 L14 8.41 L6.37 15.44"/></g><g data-part="down"><path class="liq" d="M34 39.59 L34 12.3 M26.37 32.56 L34 39.59 L41.63 32.56"/></g>`,
  glyph: `<g data-part="up"><path class="i o" d="M14 8.41 L14 35.7"/><path class="i o" d="M21.63 15.44 L14 8.41 L6.37 15.44"/></g><g data-part="down"><path class="i o" d="M34 39.59 L34 12.3"/><path class="i o" d="M26.37 32.56 L34 39.59 L41.63 32.56"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="up"><path d="M14 8.41 L14 35.7" fill="none" stroke="#2F9BFF" stroke-width="4.8"/><path d="M21.63 15.44 L14 8.41 L6.37 15.44" fill="none" stroke="#2F9BFF" stroke-width="4.8"/></g><g data-part="down"><path d="M34 39.59 L34 12.3" fill="none" stroke="#2F9BFF" stroke-width="4.8"/><path d="M26.37 32.56 L34 39.59 L41.63 32.56" fill="none" stroke="#2F9BFF" stroke-width="4.8"/></g></g></svg>`,
  parts: {up: null, down: null},
  motion: [{verb: "slide", part: "up", by: [0, -3], hold: 280, material: "whoosh", sfx: "swap"}, {verb: "slide", part: "down", by: [0, 3], hold: 280, material: "none"}],
};
