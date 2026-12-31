// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "flame-simple",
  label: "Flame simple",
  group: "Tales & fantasy",
  story: "Flickers",
  color: "#FF8A3D",
  accent: "#FFBE2E",
  body: "food",
  size: 0.2,
  simple: "flame",
  line: `<g data-part="out"><path class="s" d="M22 4.5 C23.5 12 39 17.5 39 29.5 C39 37.5 32.3 43.5 24 43.5 C15.7 43.5 9 37.5 9 29.5 C9 24 12 19.8 15.3 16.8 C15.8 19.5 17 21.3 19 22.3 C22.3 17.5 23 11 22 4.5 Z"/></g>`,
  glyph: `<g data-part="out"><path class="b" d="M22 4.5 C23.5 12 39 17.5 39 29.5 C39 37.5 32.3 43.5 24 43.5 C15.7 43.5 9 37.5 9 29.5 C9 24 12 19.8 15.3 16.8 C15.8 19.5 17 21.3 19 22.3 C22.3 17.5 23 11 22 4.5 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="out"><path d="M22 4.5 C23.5 12 39 17.5 39 29.5 C39 37.5 32.3 43.5 24 43.5 C15.7 43.5 9 37.5 9 29.5 C9 24 12 19.8 15.3 16.8 C15.8 19.5 17 21.3 19 22.3 C22.3 17.5 23 11 22 4.5 Z" fill="#FF8A3D" stroke="#FF8A3D"/></g></g></svg>`,
  parts: {out: null},
  motion: [{verb: "pop", part: "out", scale: 1.08, sfx: "fire", beats: 2}],
};
