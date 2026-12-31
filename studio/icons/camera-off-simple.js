// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "camera-off-simple",
  label: "Camera off simple",
  group: "Basic devices",
  story: "Shutter snaps, line strikes it out",
  color: "#9B5DE5",
  accent: "#FF5263",
  body: "metal",
  size: 0.8,
  simple: "camera-off",
  line: `<g data-part="base"><path class="s" d="M17.73 8.4 L18.22 7.87 L18.8 7.45 L19.46 7.16 L20.16 7.01 L27.6 7 L28.31 7.09 L28.77 7.24 L29.41 7.57 L29.78 7.87 L30.12 8.21 L33.3 13 L37.5 13 L38.23 13.06 L38.94 13.24 L39.61 13.52 L40.22 13.92 L40.77 14.41 L41.22 14.97 L41.58 15.61 L41.89 16.53 L41.99 17.26 L42 32.75"/><path class="s" d="M30.75 40 L10.26 39.99 L9.53 39.89 L8.61 39.58 L7.97 39.22 L7.23 38.59 L6.78 38.03 L6.42 37.39 L6.11 36.47 L6.01 35.74 L6 17.5 L6.11 16.53 L6.42 15.61"/><path d="M23.75 33 L22.51 32.84 L21.32 32.47 L20.65 32.14 L20.01 31.75 L19.05 30.95 L18.25 29.99 L17.63 28.91 L17.22 27.73 L17.07 27 L17 26.25"/></g><g data-part="mark"><path class="liq" d="M6.5 6.5 L41.5 41.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M6 17.5A4.5 4.5 0 0 1 10.5 13h4.2l2.9-4.4A3.4 3.4 0 0 1 20.4 7h7.2a3.4 3.4 0 0 1 2.8 1.6l2.9 4.4h4.2a4.5 4.5 0 0 1 4.5 4.5v18a4.5 4.5 0 0 1-4.5 4.5h-27A4.5 4.5 0 0 1 6 35.5Z"/><path class="ko i" d="M31 26 A7 7 0 0 1 24 33 A7 7 0 0 1 17 26 A7 7 0 0 1 24 19 A7 7 0 0 1 31 26 Z"/></g><path class="gap i" d="M6.5 6.5 L41.5 41.5"/><g data-part="mark"><path class="i" d="M6.5 6.5 L41.5 41.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M6 17.5A4.5 4.5 0 0 1 10.5 13h4.2l2.9-4.4A3.4 3.4 0 0 1 20.4 7h7.2a3.4 3.4 0 0 1 2.8 1.6l2.9 4.4h4.2a4.5 4.5 0 0 1 4.5 4.5v18a4.5 4.5 0 0 1-4.5 4.5h-27A4.5 4.5 0 0 1 6 35.5Z" fill="#9B5DE5" stroke="#9B5DE5"/><path d="M31 26 A7 7 0 0 1 24 33 A7 7 0 0 1 17 26 A7 7 0 0 1 24 19 A7 7 0 0 1 31 26 Z" fill="none" stroke="#fff"/></g><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 1.6, part: "base"}, {verb: "pop", part: "mark", scale: 1.1, origin: "0% 0%", sfx: "off", delay: 150}],
};
