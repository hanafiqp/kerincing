// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "clipboard-off-simple",
  label: "Clipboard off simple",
  group: "Reading & notes",
  story: "Clip snaps, line strikes it out",
  color: "#1FA5A5",
  accent: "#FF5263",
  body: "wood",
  size: 0.9,
  simple: "clipboard-off",
  line: `<path class="s" d="M9 18.25 L9.01 37.25 L9.15 38.21 L9.38 38.91 L9.84 39.78 L10.46 40.54 L11.22 41.16 L12.09 41.62 L13.02 41.9 L13.75 41.99 L32.75 42"/><g data-part="clip"><path class="s n" d="M17.04 7.53 L17.15 7.07 L17.57 6.24 L18.24 5.57 L19.07 5.15 L20 5 L28.47 5.04 L28.93 5.15 L29.76 5.57 L30.43 6.24 L30.67 6.64 L30.96 7.53 L31 8 L31 10.5 L30.85 11.43 L30.43 12.26 L29.76 12.93 L28.93 13.35 L28.47 13.46 L23 13.5 L22.32 13.33 L17.76 8.73 Z"/><path d="M17.01 7.75 L17.09 7.26 L17.25 6.79 L17.49 6.36 L17.79 5.97 L18.16 5.63 L18.57 5.36 L19.03 5.16 L19.51 5.04 L20 5 L28.25 5.01 L28.74 5.09 L29.43 5.36 L29.84 5.63 L30.21 5.97 L30.51 6.36 L30.75 6.79 L30.96 7.51 L31 8 L31 10.5 L30.96 10.99 L30.75 11.71 L30.51 12.14 L30.21 12.53 L29.84 12.87 L29.43 13.14 L28.97 13.34 L28.49 13.46 L28 13.5 L22.75 13.5"/></g><path d="M39 29.75 L39 14 L38.9 13.02 L38.71 12.32 L38.29 11.43 L37.7 10.64 L37.17 10.13 L36.78 9.84 L35.91 9.38 L35.21 9.15 L34.49 9.02 L31 9"/><g data-part="mark"><path class="liq" d="M6.5 6.5 L41.5 41.5"/></g>`,
  glyph: `<path class="b" d="M17 9 H14 A5 5 0 0 0 9 14 V37 A5 5 0 0 0 14 42 H34 A5 5 0 0 0 39 37 V14 A5 5 0 0 0 34 9 H31"/><g data-part="clip"><path class="gap b" d="M20 5 H28 A3 3 0 0 1 31 8 V10.5 A3 3 0 0 1 28 13.5 H20 A3 3 0 0 1 17 10.5 V8 A3 3 0 0 1 20 5 Z"/><path class="b" d="M20 5 H28 A3 3 0 0 1 31 8 V10.5 A3 3 0 0 1 28 13.5 H20 A3 3 0 0 1 17 10.5 V8 A3 3 0 0 1 20 5 Z"/></g><path class="gap i" d="M6.5 6.5 L41.5 41.5"/><g data-part="mark"><path class="i" d="M6.5 6.5 L41.5 41.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M17 9 H14 A5 5 0 0 0 9 14 V37 A5 5 0 0 0 14 42 H34 A5 5 0 0 0 39 37 V14 A5 5 0 0 0 34 9 H31" fill="#1FA5A5" stroke="#1FA5A5"/><g data-part="clip"><path d="M20 5 H28 A3 3 0 0 1 31 8 V10.5 A3 3 0 0 1 28 13.5 H20 A3 3 0 0 1 17 10.5 V8 A3 3 0 0 1 20 5 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M20 5 H28 A3 3 0 0 1 31 8 V10.5 A3 3 0 0 1 28 13.5 H20 A3 3 0 0 1 17 10.5 V8 A3 3 0 0 1 20 5 Z" fill="#1FA5A5" stroke="#1FA5A5"/></g><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {clip: null, mark: null},
  motion: [{verb: "slide", by: [0, -2], hold: 50, material: "stapler", part: "clip"}, {verb: "pop", part: "mark", scale: 1.1, origin: "0% 0%", sfx: "off", delay: 150}],
};
