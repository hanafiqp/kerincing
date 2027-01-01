// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "search-map-pin-simple",
  label: "Search map pin simple",
  group: "Find & link",
  story: "Lens looks round, pin lands",
  color: "#2F9BFF",
  body: "glass",
  size: 0.8,
  simple: "search-map-pin",
  line: `<g data-part="base"><path class="liq" d="M23.86 30.27 L22.72 30.75 L21.78 31.05 L20.58 31.33 L19.6 31.46 L18.61 31.52 L17.37 31.48 L16.39 31.37 L15.42 31.18 L14.23 30.83 L13.31 30.48 L12.41 30.05 L11.35 29.42 L10.54 28.85 L9.6 28.04 L8.91 27.33 L8.12 26.38 L7.57 25.56 L7.07 24.71 L6.55 23.59 L6.21 22.66 L5.94 21.7 L5.72 20.49 L5.62 19.5 L5.61 18.27 L5.69 17.28 L5.89 16.06 L6.14 15.1 L6.55 13.93 L6.96 13.03 L7.57 11.96 L8.12 11.14 L8.75 10.37 L9.43 9.65 L10.35 8.83 L11.14 8.24 L11.98 7.71 L12.86 7.25 L14 6.77 L15.18 6.4 L16.14 6.19 L17.12 6.06 L18.36 6 L19.6 6.06 L20.58 6.19 L21.54 6.4 L22.49 6.69 L23.41 7.04 L24.52 7.59 L25.37 8.1 L26.37 8.83 L27.12 9.48 L27.97 10.37 L28.6 11.14 L29.28 12.17 L29.87 13.26 L30.26 14.16 L30.58 15.1 L30.88 16.3 L31.06 17.52 L31.12 18.51 L31.1 19.5 L31 20.49 L30.78 21.7 L30.51 22.66"/></g><g data-part="mark"><path class="liq" d="M36.5 45.2 C32 41 29.6 38 29.6 34.6 A6.9 6.9 0 0 1 43.4 34.6 C43.4 38 41 41 36.5 45.2 Z"/><circle class="pt" cx="36.5" cy="34.6" r="2"/></g>`,
  glyph: `<g data-part="base"><path class="i o" d="M31.12 18.76 A12.76 12.76 0 0 1 18.36 31.52 A12.76 12.76 0 0 1 5.6 18.76 A12.76 12.76 0 0 1 18.36 6 A12.76 12.76 0 0 1 31.12 18.76 Z"/><path class="i o" d="M27.6 28 L36.84 37.24"/></g><path class="gap b" d="M36.5 45.2 C32 41 29.6 38 29.6 34.6 A6.9 6.9 0 0 1 43.4 34.6 C43.4 38 41 41 36.5 45.2 Z"/><path class="gap b" d="M38.5 34.6 A2 2 0 0 1 36.5 36.6 A2 2 0 0 1 34.5 34.6 A2 2 0 0 1 36.5 32.6 A2 2 0 0 1 38.5 34.6 Z"/><g data-part="mark"><path class="i o" d="M36.5 45.2 C32 41 29.6 38 29.6 34.6 A6.9 6.9 0 0 1 43.4 34.6 C43.4 38 41 41 36.5 45.2 Z"/><circle class="pt" cx="36.5" cy="34.6" r="2"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M31.12 18.76 A12.76 12.76 0 0 1 18.36 31.52 A12.76 12.76 0 0 1 5.6 18.76 A12.76 12.76 0 0 1 18.36 6 A12.76 12.76 0 0 1 31.12 18.76 Z" fill="none" stroke="#2F9BFF" stroke-width="4.8"/><path d="M27.6 28 L36.84 37.24" fill="none" stroke="#2F9BFF" stroke-width="4.8"/></g><path d="M36.5 45.2 C32 41 29.6 38 29.6 34.6 A6.9 6.9 0 0 1 43.4 34.6 C43.4 38 41 41 36.5 45.2 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M38.5 34.6 A2 2 0 0 1 36.5 36.6 A2 2 0 0 1 34.5 34.6 A2 2 0 0 1 36.5 32.6 A2 2 0 0 1 38.5 34.6 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 45.2 C32 41 29.6 38 29.6 34.6 A6.9 6.9 0 0 1 43.4 34.6 C43.4 38 41 41 36.5 45.2 Z" fill="none" stroke="#2F9BFF" stroke-width="4.8"/><circle cx="36.5" cy="34.6" r="2" fill="#2F9BFF"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "slide", by: [-3, -2], hold: 50, material: "whoosh", part: "base"}, {part: "mark", verb: "slide", by: [0, -2.8], hold: 70, sfx: "drop", delay: 150}],
};
