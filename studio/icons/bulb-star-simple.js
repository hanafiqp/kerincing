// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "bulb-star-simple",
  label: "Bulb star simple",
  group: "Hardware",
  story: "Bulb swings, star twirls",
  color: "#FFB81C",
  accent: "#5B7CFF",
  body: "glass",
  size: 0.5,
  simple: "bulb-star",
  line: `<g data-part="bulb"><path class="s n" d="M23.74 29.76 L15.28 29.76 L15.09 28.21 L14.58 26.86 L13.83 25.64 L11.48 22.69 L10.57 21.38 L9.99 20.29 L9.67 19.49 L9.23 17.69 L9.13 15.62 L9.21 14.63 L9.49 13.17 L9.78 12.21 L10.36 10.84 L10.84 9.97 L11.69 8.74 L12.34 7.99 L13.43 6.97 L14.63 6.09 L15.5 5.59 L16.86 4.99 L17.81 4.68 L18.77 4.45 L20.25 4.26 L21.75 4.26 L22.74 4.37 L24.67 4.82 L26.5 5.59 L27.37 6.09 L28.57 6.97 L29.99 8.36 L31.16 9.97 L31.85 11.29 L32.22 12.21 L32.71 14.14 L32.88 16.12 L32.77 17.69 L32.33 19.49 L31.63 21.03 L30.76 22.38 L27.97 25.94 L27.27 27.18 L26.87 28.33 L26.2 28.53 L26.13 28.63 L25.46 28.88 L24.25 29.74 Z"/><path d="M23.98 29.76 L15.28 29.76 L15.23 28.95 L15.08 28.19 L14.86 27.49 L14.47 26.67 L14.1 26.04 L13.57 25.29 L11.65 22.92 L10.94 21.95 L10.2 20.72 L9.68 19.53 L9.42 18.65 L9.23 17.7 L9.13 16.67 L9.13 15.62 L9.21 14.63 L9.38 13.65 L9.63 12.69 L10.05 11.52 L10.47 10.62 L10.97 9.75 L11.54 8.94 L12.17 8.17 L12.87 7.46 L13.82 6.66 L14.63 6.09 L15.5 5.59 L16.63 5.07 L17.57 4.75 L18.77 4.45 L20.01 4.28 L21.25 4.24 L22.49 4.33 L23.71 4.55 L24.67 4.82 L25.6 5.17 L26.72 5.71 L27.78 6.36 L28.76 7.13 L29.66 7.99 L30.46 8.94 L31.03 9.75 L31.64 10.84 L32.05 11.75 L32.37 12.69 L32.67 13.89 L32.81 14.88 L32.88 15.87 L32.85 16.94 L32.73 17.95 L32.52 18.88 L32.07 20.14 L31.39 21.44 L30.47 22.76 L28.65 25 L28 25.89 L27.36 26.99 L27.08 27.66 L26.92 28.19 M17.48 37.68 L22.82 37.68"/></g><g data-part="mark"><path class="s ac" d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z"/></g>`,
  glyph: `<g data-part="bulb"><path class="b" d="M15.28 29.76 C15.28 24.48 9.12 23.16 9.12 16.12 A11.88 11.88 0 0 1 32.88 16.12 C32.88 23.16 26.72 24.48 26.72 29.76 Z"/><path class="i" d="M17.48 37.68 H24.52"/></g><path class="gap b" d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z"/><g data-part="mark"><path class="i" d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="bulb"><path d="M15.28 29.76 C15.28 24.48 9.12 23.16 9.12 16.12 A11.88 11.88 0 0 1 32.88 16.12 C32.88 23.16 26.72 24.48 26.72 29.76 Z" fill="#FFB81C" stroke="#FFB81C"/><path d="M17.48 37.68 H24.52" fill="none" stroke="#FFB81C"/></g><path d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z" fill="none" stroke="#5B7CFF"/></g></g></svg>`,
  parts: {bulb: null, mark: null},
  motion: [{verb: "ring", part: "bulb", pivot: [21, 39], amp: 8, cycles: 1, tone: "none", sfx: "clink"}, {verb: "spin", part: "mark", pivot: [36.5, 36.5], turns: 1, duration: 700, sfx: "sparkle", delay: 150}],
};
