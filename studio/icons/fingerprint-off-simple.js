// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "fingerprint-off-simple",
  label: "Fingerprint off simple",
  group: "Device actions",
  story: "Finger presses, line strikes it out",
  color: "#14B8A6",
  body: "creature",
  size: 0.3,
  simple: "fingerprint-off",
  line: `<g data-part="base"><path class="liq" d="M23.28 32.58 L22.78 35.43 L22.15 38.14 L21.36 40.73 L20.5 43 M14.5 40 L14.88 38.6 L15.17 37.18 L15.4 35.72 L15.59 34 L15.77 30.49 L15.81 25.03 M22.52 13.43 L23.5 13.31 L24.5 13.31 L25.48 13.43 L26.44 13.67 L27.37 14.02 L28.24 14.48 L29.06 15.05 L29.8 15.7 L30.45 16.44 L31.02 17.26 L31.48 18.13 L31.75 18.83 L32.02 19.78 L32.14 20.51 L32.2 21.25 L32.2 22.91 M30.59 39.83 L30 42 M7.5 33 L7.76 30.95 L7.91 28.67 L7.98 26.16 L8.03 20.51 L8.19 19.02 L8.49 17.56 M16.58 7.32 L17.71 6.79 L18.87 6.35 L20.06 5.99 L21.28 5.73 L22.51 5.57 L23.75 5.5 L25.24 5.55 L26.48 5.69 L27.7 5.93 L28.9 6.27 L30.07 6.69 L31.2 7.21 L32.29 7.81 L33.32 8.5 L34.31 9.26 L35.4 10.27 L36.08 11.01 L36.86 11.98 L37.56 13 L38.06 13.86 L38.61 14.98 L38.99 15.9 L39.38 17.08 L39.67 18.29 L39.93 20.01 L40 21.76 L39.92 26.35 L39.66 30.5"/></g><g data-part="mark"><path class="liq" d="M6.5 6.5 L41.5 41.5"/></g>`,
  glyph: `<g data-part="base"><path class="i o" d="M24 21.5 C24 30 23 37 20.5 43"/><path class="i o" d="M14.5 40 C16 35 15.8 30 15.8 21.5 A8.2 8.2 0 0 1 32.2 21.5 C32.2 29.5 31.8 36 30 42"/><path class="i o" d="M7.5 33 C8 30 8 26 8 21.5 A16 16 0 0 1 40 21.5 C40 26.5 39.8 31 39 35.5"/></g><path class="gap i" d="M6.5 6.5 L41.5 41.5"/><g data-part="mark"><path class="i o" d="M6.5 6.5 L41.5 41.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M24 21.5 C24 30 23 37 20.5 43" fill="none" stroke="#14B8A6" stroke-width="4.8"/><path d="M14.5 40 C16 35 15.8 30 15.8 21.5 A8.2 8.2 0 0 1 32.2 21.5 C32.2 29.5 31.8 36 30 42" fill="none" stroke="#14B8A6" stroke-width="4.8"/><path d="M7.5 33 C8 30 8 26 8 21.5 A16 16 0 0 1 40 21.5 C40 26.5 39.8 31 39 35.5" fill="none" stroke="#14B8A6" stroke-width="4.8"/></g><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#14B8A6" stroke-width="4.8"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 2, sfx: "query", part: "base"}, {verb: "pop", part: "mark", scale: 1.1, origin: "0% 0%", sfx: "off", delay: 150}],
};
