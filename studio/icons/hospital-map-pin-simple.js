// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "hospital-map-pin-simple",
  label: "Hospital map pin simple",
  group: "Building actions",
  story: "Doors slide, pin lands",
  color: "#26C6A6",
  accent: "#FF5263",
  body: "stone",
  size: 7,
  simple: "hospital-map-pin",
  line: `<g data-part="base"><path class="s n" d="M23.22 37.24 L6.92 37.24 L6.92 9.08 L7.04 8.17 L7.39 7.32 L7.65 6.94 L8.3 6.29 L9.09 5.83 L9.98 5.59 L10.44 5.56 L32.02 5.59 L32.47 5.68 L33.32 6.03 L34.05 6.59 L34.61 7.32 L34.96 8.17 L35.08 9.08 L35.08 20.94 L34.2 21.53 L31.53 22.3 L29.88 23.1 L28.34 24.1 L27.66 24.71 L27.02 25.35 L25.87 26.73 L25.37 27.47 L24.52 29.01 L24.18 29.8 L23.64 31.44 L23.45 32.27 L23.23 33.94 L23.2 34.78 L23.4 36.42 Z"/><path d="M6.92 37.24 L6.93 8.84 L7.05 8.13 L7.21 7.68 L7.43 7.25 L7.87 6.68 L8.22 6.35 L8.61 6.07 L9.04 5.85 L9.49 5.69 L9.96 5.59 L10.44 5.56 L31.56 5.56 L32.04 5.59 L32.51 5.69 L32.96 5.85 L33.39 6.07 L33.96 6.51 L34.44 7.05 L34.79 7.68 L34.95 8.13 L35.05 8.6 L35.08 9.08 L35.08 21.29 M3.4 37.24 L23.37 37.24 M17.48 37.24 L17.48 30.2 L23.79 30.2"/><path d="M21 12.16 V23.6 M15.28 17.88 H26.72"/></g><g data-part="mark"><path class="s ac" d="M36.5 45.2 C32 41 29.6 38 29.6 34.6 A6.9 6.9 0 0 1 43.4 34.6 C43.4 38 41 41 36.5 45.2 Z"/><circle class="pt" cx="36.5" cy="34.6" r="2"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M6.92 37.24 V9.08 A3.52 3.52 0 0 1 10.44 5.56 H31.56 A3.52 3.52 0 0 1 35.08 9.08 V37.24"/><path class="i" d="M3.4 37.24 H38.6"/><path class="ko i" d="M17.48 37.24 V30.2 H24.52 V37.24"/><path class="ko i" d="M21 12.16 V23.6"/><path class="ko i" d="M15.28 17.88 H26.72"/></g><path class="gap b" d="M36.5 45.2 C32 41 29.6 38 29.6 34.6 A6.9 6.9 0 0 1 43.4 34.6 C43.4 38 41 41 36.5 45.2 Z"/><path class="gap b" d="M38.5 34.6 A2 2 0 0 1 36.5 36.6 A2 2 0 0 1 34.5 34.6 A2 2 0 0 1 36.5 32.6 A2 2 0 0 1 38.5 34.6 Z"/><g data-part="mark"><path class="i" d="M36.5 45.2 C32 41 29.6 38 29.6 34.6 A6.9 6.9 0 0 1 43.4 34.6 C43.4 38 41 41 36.5 45.2 Z"/><circle class="pt" cx="36.5" cy="34.6" r="2"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M6.92 37.24 V9.08 A3.52 3.52 0 0 1 10.44 5.56 H31.56 A3.52 3.52 0 0 1 35.08 9.08 V37.24" fill="#26C6A6" stroke="#26C6A6"/><path d="M3.4 37.24 H38.6" fill="none" stroke="#26C6A6"/><path d="M17.48 37.24 V30.2 H24.52 V37.24" fill="none" stroke="#fff"/><path d="M21 12.16 V23.6" fill="none" stroke="#fff"/><path d="M15.28 17.88 H26.72" fill="none" stroke="#fff"/></g><path d="M36.5 45.2 C32 41 29.6 38 29.6 34.6 A6.9 6.9 0 0 1 43.4 34.6 C43.4 38 41 41 36.5 45.2 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M38.5 34.6 A2 2 0 0 1 36.5 36.6 A2 2 0 0 1 34.5 34.6 A2 2 0 0 1 36.5 32.6 A2 2 0 0 1 38.5 34.6 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 45.2 C32 41 29.6 38 29.6 34.6 A6.9 6.9 0 0 1 43.4 34.6 C43.4 38 41 41 36.5 45.2 Z" fill="none" stroke="#FF5263"/><circle cx="36.5" cy="34.6" r="2" fill="#FF5263"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 1.4, sfx: "swoosh", part: "base"}, {part: "mark", verb: "slide", by: [0, -2.8], hold: 70, sfx: "drop", delay: 150}],
};
