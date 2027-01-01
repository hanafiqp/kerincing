// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "search-heart-simple",
  label: "Search heart simple",
  group: "Basic tools",
  story: "Lens looks round, heart beats",
  color: "#2F9BFF",
  body: "glass",
  size: 0.8,
  simple: "search-heart",
  line: `<g data-part="base"><path class="liq" d="M24.52 29.93 L23.41 30.48 L22.49 30.83 L21.3 31.18 L20.33 31.37 L19.1 31.5 L18.11 31.52 L16.88 31.43 L15.66 31.23 L14.7 30.98 L13.53 30.57 L12.41 30.05 L11.56 29.55 L10.74 29 L9.79 28.21 L8.91 27.33 L8.12 26.38 L7.44 25.35 L6.85 24.26 L6.46 23.36 L6.07 22.18 L5.84 21.22 L5.66 20 L5.6 18.76 L5.66 17.52 L5.79 16.54 L6.07 15.34 L6.37 14.4 L6.85 13.26 L7.31 12.38 L7.98 11.34 L8.75 10.37 L9.6 9.48 L10.54 8.67 L11.56 7.97 L12.63 7.36 L13.53 6.95 L14.46 6.61 L15.66 6.29 L16.88 6.09 L18.11 6 L19.1 6.02 L20.33 6.15 L21.3 6.34 L22.49 6.69 L23.41 7.04 L24.52 7.59 L25.58 8.24 L26.56 8.99 L27.47 9.83 L28.29 10.75 L29.02 11.75 L29.53 12.6 L30.08 13.71 L30.51 14.86 L30.78 15.82 L31 17.03 L31.11 18.27 L31.1 19.5 L31 20.49 L30.78 21.7 L30.51 22.66 L30.08 23.81 L29.53 24.92 L29.02 25.77"/></g><g data-part="mark"><path class="liq" d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z"/></g>`,
  glyph: `<g data-part="base"><path class="i o" d="M31.12 18.76 A12.76 12.76 0 0 1 18.36 31.52 A12.76 12.76 0 0 1 5.6 18.76 A12.76 12.76 0 0 1 18.36 6 A12.76 12.76 0 0 1 31.12 18.76 Z"/><path class="i o" d="M27.6 28 L36.84 37.24"/></g><path class="gap b" d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z"/><g data-part="mark"><path class="i o" d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M31.12 18.76 A12.76 12.76 0 0 1 18.36 31.52 A12.76 12.76 0 0 1 5.6 18.76 A12.76 12.76 0 0 1 18.36 6 A12.76 12.76 0 0 1 31.12 18.76 Z" fill="none" stroke="#2F9BFF" stroke-width="4.8"/><path d="M27.6 28 L36.84 37.24" fill="none" stroke="#2F9BFF" stroke-width="4.8"/></g><path d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z" fill="none" stroke="#2F9BFF" stroke-width="4.8"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "slide", by: [-3, -2], hold: 50, material: "whoosh", part: "base", sfx: "touch"}, {verb: "pop", part: "mark", scale: 1.28, beats: 2, gap: 190, tone: "beat", delay: 150}],
};
