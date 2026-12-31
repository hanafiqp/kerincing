// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "log-out-simple",
  label: "Log out simple",
  group: "Cursors & actions",
  story: "Slides out and back",
  color: "#2F9BFF",
  body: "wood",
  size: 2,
  simple: "log-out",
  line: `<path class="liq" d="M19 42h-7a5 5 0 0 1-5-5V11a5 5 0 0 1 5-5h7"/><g data-part="arrow"><path class="liq" d="M32 33l9-9-9-9 M41 24H19"/></g>`,
  glyph: `<path class="i o" d="M19 42h-7a5 5 0 0 1-5-5V11a5 5 0 0 1 5-5h7"/><g data-part="arrow"><path class="i o" d="M32 33l9-9-9-9"/><path class="i o" d="M41 24H19"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M19 42h-7a5 5 0 0 1-5-5V11a5 5 0 0 1 5-5h7" fill="none" stroke="#2F9BFF" stroke-width="4.8"/><g data-part="arrow"><path d="M32 33l9-9-9-9" fill="none" stroke="#2F9BFF" stroke-width="4.8"/><path d="M41 24H19" fill="none" stroke="#2F9BFF" stroke-width="4.8"/></g></g></svg>`,
  parts: {arrow: null},
  motion: [{verb: "slide", part: "arrow", by: [2.8, 0], hold: 300, sfx: "glide"}],
};
