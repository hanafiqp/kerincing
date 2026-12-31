// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "map-pin-off-simple",
  label: "Map pin off simple",
  group: "Basic places & time",
  story: "Pin hops, line strikes it out",
  color: "#F04A50",
  accent: "#FFC83D",
  body: "plastic",
  size: 0.5,
  simple: "map-pin-off",
  line: `<g data-part="base"><g data-part="pin"><path class="s" d="M16.04 6.77 L17.2 6.12 L18.41 5.57 L19.68 5.13 L20.78 4.85 L22.13 4.61 L23.29 4.52 L24.47 4.51 L25.87 4.61 L27 4.8 L28.32 5.13 L29.38 5.49 L30.6 6.02 L31.58 6.54 L32.69 7.26 L33.73 8.07 L34.69 8.97 L35.57 9.94 L36.36 10.99 L37.07 12.11 L37.57 13.1 L38.09 14.33 L38.43 15.4 L38.75 16.72 L38.91 17.86 L38.99 19.03 L38.98 20.26 L38.87 21.39 L38.64 22.69 L38.34 23.8 L37.89 25.09 L37.41 26.2 L36.75 27.49"/><path class="s" d="M28.7 37.97 L24 43 L19.3 37.97 L16.17 34.42 L14.86 32.82 L13.67 31.27 L12.73 29.93 L11.89 28.61 L11.15 27.31 L10.51 26.01 L9.97 24.72 L9.55 23.43 L9.25 22.13 L9.06 20.83 L9 19.69 L9.05 18.33"/><path d="M23.75 14.51 L24.25 14.51 L24.98 14.6 L25.91 14.88 L26.78 15.34 L27.54 15.96 L28.16 16.72 L28.62 17.59 L28.9 18.52 L28.99 19.25 L28.99 19.75"/></g></g><g data-part="mark"><path class="liq" d="M6.5 6.5 L41.5 41.5"/></g>`,
  glyph: `<g data-part="base"><g data-part="pin"><path class="b" d="M24 43 C15 33.5 9 27 9 19.5 C9 11.2 15.7 4.5 24 4.5 C32.3 4.5 39 11.2 39 19.5 C39 27 33 33.5 24 43 Z"/><path class="ko n" d="M29 19.5 A5 5 0 0 1 24 24.5 A5 5 0 0 1 19 19.5 A5 5 0 0 1 24 14.5 A5 5 0 0 1 29 19.5 Z"/></g></g><path class="gap i" d="M6.5 6.5 L41.5 41.5"/><g data-part="mark"><path class="i" d="M6.5 6.5 L41.5 41.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><g data-part="pin"><path d="M24 43 C15 33.5 9 27 9 19.5 C9 11.2 15.7 4.5 24 4.5 C32.3 4.5 39 11.2 39 19.5 C39 27 33 33.5 24 43 Z" fill="#F04A50" stroke="#F04A50"/><path d="M29 19.5 A5 5 0 0 1 24 24.5 A5 5 0 0 1 19 19.5 A5 5 0 0 1 24 14.5 A5 5 0 0 1 29 19.5 Z" fill="#fff"/></g></g><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#FFC83D"/></g></g></svg>`,
  parts: {base: null, pin: "base", mark: null},
  motion: [{verb: "slide", part: "pin", by: [1.5, -1.5], hold: 50, sfx: "touch"}, {verb: "pop", part: "mark", scale: 1.06, origin: "0% 0%", sfx: "off", delay: 150}],
};
