// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "droplet-simple",
  label: "Droplet simple",
  group: "Weather",
  story: "Falls and wobbles",
  color: "#2F9BFF",
  body: "water",
  size: 0.3,
  simple: "droplet",
  line: `<g data-part="drop"><path class="s" d="M24 4.5 C30 12 38.5 20 38.5 29 C38.5 37.3 32 43.5 24 43.5 C16 43.5 9.5 37.3 9.5 29 C9.5 20 18 12 24 4.5 Z"/></g>`,
  glyph: `<g data-part="drop"><path class="b" d="M24 4.5 C30 12 38.5 20 38.5 29 C38.5 37.3 32 43.5 24 43.5 C16 43.5 9.5 37.3 9.5 29 C9.5 20 18 12 24 4.5 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="drop"><path d="M24 4.5 C30 12 38.5 20 38.5 29 C38.5 37.3 32 43.5 24 43.5 C16 43.5 9.5 37.3 9.5 29 C9.5 20 18 12 24 4.5 Z" fill="#2F9BFF" stroke="#2F9BFF"/></g></g></svg>`,
  parts: {drop: null},
  motion: [{verb: "slide", part: "drop", by: [0, 2.5], hold: 50, sfx: "drop"}],
};
