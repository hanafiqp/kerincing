// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "luggage-set-simple",
  label: "Luggage set simple",
  group: "Trips",
  story: "Both bags, ready to go",
  color: "#4A90FF",
  accent: "#FF8A3D",
  body: "leather",
  size: 2,
  simple: "luggage-set",
  line: `<g data-part="big"><path class="s n" d="M18.5 40 L9.5 40 L8.52 39.9 L7.59 39.62 L6.72 39.16 L5.63 38.17 L5.09 37.36 L4.6 35.98 L4.5 35 L4.52 16.51 L4.72 15.55 L5.09 14.64 L5.96 13.46 L7.14 12.59 L8.05 12.22 L9.01 12.02 L25.99 12.02 L26.95 12.22 L27.86 12.59 L28.67 13.13 L29.66 14.22 L28.55 14.99 L27.36 15.45 L26.34 16.25 L25.45 17.2 L24.72 18.28 L24.29 19.62 L24.05 22.45 L23.1 22.96 L22.25 23.61 L20.76 25.2 L20.13 26.11 L19.18 28.12 L18.86 29.2 L18.65 31.43 L18.66 38.54 Z"/><path d="M18.5 40 L9.5 40 L8.52 39.9 L7.59 39.62 L6.93 39.29 L6.52 39.02 L5.8 38.36 L5.34 37.78 L5.09 37.36 L4.88 36.91 L4.65 36.21 L4.52 35.49 L4.5 35 L4.5 17 L4.6 16.02 L4.88 15.09 L5.21 14.43 L5.63 13.83 L6.14 13.3 L6.72 12.84 L7.36 12.48 L7.82 12.29 L8.52 12.1 L9.25 12.01 L25.99 12.02 L26.48 12.1 L27.18 12.29 L28.07 12.71 L28.67 13.13 L29.04 13.46 L29.37 13.83 L29.79 14.43"/><path d="M11.5 12 V4.5 H23.5 V12"/></g><g data-part="small"><path d="M29 27.5 H39.5 A4 4 0 0 1 43.5 31.5 V38.5 A4 4 0 0 1 39.5 42.5 H29 A4 4 0 0 1 25 38.5 V31.5 A4 4 0 0 1 29 27.5 Z"/><path d="M30.5 27.5 V21 H38 V27.5"/></g>`,
  glyph: `<g data-part="big"><path class="b" d="M9.5 12 H25.5 A5 5 0 0 1 30.5 17 V35 A5 5 0 0 1 25.5 40 H9.5 A5 5 0 0 1 4.5 35 V17 A5 5 0 0 1 9.5 12 Z"/><path class="i" d="M11.5 12 V4.5 H23.5 V12"/></g><path class="gap b" d="M29 27.5 H39.5 A4 4 0 0 1 43.5 31.5 V38.5 A4 4 0 0 1 39.5 42.5 H29 A4 4 0 0 1 25 38.5 V31.5 A4 4 0 0 1 29 27.5 Z"/><path class="gap i" d="M30.5 27.5 V21 H38 V27.5"/><g data-part="small"><path class="i" d="M29 27.5 H39.5 A4 4 0 0 1 43.5 31.5 V38.5 A4 4 0 0 1 39.5 42.5 H29 A4 4 0 0 1 25 38.5 V31.5 A4 4 0 0 1 29 27.5 Z"/><path class="i" d="M30.5 27.5 V21 H38 V27.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="big"><path d="M9.5 12 H25.5 A5 5 0 0 1 30.5 17 V35 A5 5 0 0 1 25.5 40 H9.5 A5 5 0 0 1 4.5 35 V17 A5 5 0 0 1 9.5 12 Z" fill="#4A90FF" stroke="#4A90FF"/><path d="M11.5 12 V4.5 H23.5 V12" fill="none" stroke="#4A90FF"/></g><path d="M29 27.5 H39.5 A4 4 0 0 1 43.5 31.5 V38.5 A4 4 0 0 1 39.5 42.5 H29 A4 4 0 0 1 25 38.5 V31.5 A4 4 0 0 1 29 27.5 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M30.5 27.5 V21 H38 V27.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="small"><path d="M29 27.5 H39.5 A4 4 0 0 1 43.5 31.5 V38.5 A4 4 0 0 1 39.5 42.5 H29 A4 4 0 0 1 25 38.5 V31.5 A4 4 0 0 1 29 27.5 Z" fill="none" stroke="#4A90FF"/><path d="M30.5 27.5 V21 H38 V27.5" fill="none" stroke="#4A90FF"/></g></g></svg>`,
  parts: {big: null, small: null},
  motion: [{verb: "press", part: "big", depth: 2, sfx: "boot"}, {verb: "slide", part: "small", by: [0, -2.4], hold: 50, sfx: "none", delay: 90}],
};
