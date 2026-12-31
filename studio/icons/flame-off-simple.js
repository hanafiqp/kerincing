// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "flame-off-simple",
  label: "Flame off simple",
  group: "Everyday actions",
  story: "Flame licks, line strikes it out",
  color: "#FF8A3D",
  accent: "#FF5263",
  body: "glass",
  size: 0.3,
  simple: "flame-off",
  line: `<g data-part="base"><path class="s" d="M32.16 41.32 L30.98 41.95 L29.74 42.48 L28.44 42.9 L27.31 43.17 L25.92 43.39 L24.73 43.48 L23.51 43.49 L22.08 43.39 L20.91 43.22 L19.56 42.9 L18.26 42.48 L17.02 41.95 L16.03 41.43 L14.92 40.73 L13.88 39.93 L12.92 39.05 L12.05 38.09 L11.4 37.23 L10.71 36.13 L10.22 35.16 L9.73 33.95 L9.42 32.89 L9.15 31.57 L9.03 30.43 L9 29.23 L9.08 27.91 L9.28 26.65 L9.57 25.44 L9.96 24.28 L10.43 23.17 L10.97 22.11 L11.71 20.9"/><path class="s" d="M22.24 13.07 L22.39 11.1 L22.41 8.84 L22.28 6.81 L22 4.5 L22.31 5.57 L22.8 6.62 L23.55 7.81 L24.47 8.97 L25.39 9.99 L26.56 11.16 L31.15 15.39 L32.97 17.17 L34.83 19.23 L36.21 21.06 L36.94 22.22 L37.48 23.21 L37.95 24.25 L38.34 25.32 L38.65 26.42 L38.86 27.57 L38.98 28.76 L39 29.73"/></g><g data-part="mark"><path class="liq" d="M6.5 6.5 L41.5 41.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M22 4.5 C23.5 12 39 17.5 39 29.5 C39 37.5 32.3 43.5 24 43.5 C15.7 43.5 9 37.5 9 29.5 C9 24 12 19.8 15.3 16.8 C15.8 19.5 17 21.3 19 22.3 C22.3 17.5 23 11 22 4.5 Z"/></g><path class="gap i" d="M6.5 6.5 L41.5 41.5"/><g data-part="mark"><path class="i" d="M6.5 6.5 L41.5 41.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M22 4.5 C23.5 12 39 17.5 39 29.5 C39 37.5 32.3 43.5 24 43.5 C15.7 43.5 9 37.5 9 29.5 C9 24 12 19.8 15.3 16.8 C15.8 19.5 17 21.3 19 22.3 C22.3 17.5 23 11 22 4.5 Z" fill="#FF8A3D" stroke="#FF8A3D"/></g><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 42], amp: 6, cycles: 1, tone: "none", sfx: "fire", part: "base"}, {verb: "pop", part: "mark", scale: 1.1, origin: "0% 0%", sfx: "off", delay: 150}],
};
