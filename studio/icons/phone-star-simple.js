// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "phone-star-simple",
  label: "Phone star simple",
  group: "Calls & calendar",
  story: "Handset rattles, star twirls",
  color: "#22C55E",
  accent: "#FFC83D",
  body: "plastic",
  size: 0.7,
  simple: "phone-star",
  line: `<g data-part="handset"><path class="s n" d="M22.09 34.63 L20.45 33.89 L18.87 33.05 L17.36 32.11 L15.57 30.81 L14.23 29.67 L12.67 28.12 L11.23 26.45 L10.18 25.02 L8.99 23.13 L8.14 21.54 L7.22 19.45 L6.59 17.71 L5.95 15.45 L5.47 13.1 L5.16 10.66 L5.22 9.67 L5.53 8.72 L6.06 7.88 L6.78 7.2 L7.66 6.72 L8.13 6.56 L9.12 6.44 L14.84 6.44 L18.36 14.8 L13.96 18.32 L15.11 20.46 L15.92 21.67 L16.81 22.83 L18.48 24.61 L20.34 26.19 L22.36 27.54 L24.08 28.44 L27.6 24.04 L30.68 25.34 L30.62 26.19 L30.14 27.08 L29.97 27.58 L29.7 27.91 L27.52 28.19 L26.36 28.48 L25.83 28.71 L24.84 29.3 L23.56 30.45 L22.69 31.89 L22.17 34.08 Z"/><path d="M22.09 34.63 L20.24 33.79 L18.29 32.71 L16.45 31.48 L14.72 30.11 L13.12 28.6 L11.65 26.96 L10.31 25.2 L9.1 23.33 L7.95 21.13 L6.97 18.81 L6.19 16.37 L5.6 13.81 L5.21 11.15 L5.15 10.41 L5.18 9.91 L5.34 9.18 L5.53 8.72 L5.77 8.28 L6.22 7.69 L6.78 7.2 L7.43 6.82 L8.13 6.56 L8.62 6.47 L14.84 6.44 L18.36 14.8 L13.96 18.32 L14.5 19.4 L15.23 20.66 L15.92 21.67 L16.81 22.83 L17.62 23.75 L18.65 24.78 L19.76 25.74 L20.73 26.48 L22.36 27.54 L24.08 28.44 L27.6 24.04 L30.76 25.37"/></g><g data-part="mark"><path class="s ac" d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z"/></g>`,
  glyph: `<g data-part="handset"><path class="b" d="M14.84 6.44 l3.52 8.36 l-4.4 3.52 c2.02 4.4 5.72 8.1 10.12 10.12 l3.52 -4.4 l8.36 3.52 v5.28 a3.96 3.96 0 0 1 -4.22 3.96 C17.04 35.92 6.48 25.36 5.16 10.66 A3.96 3.96 0 0 1 9.12 6.44 Z"/></g><path class="gap b" d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z"/><g data-part="mark"><path class="i" d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="handset"><path d="M14.84 6.44 l3.52 8.36 l-4.4 3.52 c2.02 4.4 5.72 8.1 10.12 10.12 l3.52 -4.4 l8.36 3.52 v5.28 a3.96 3.96 0 0 1 -4.22 3.96 C17.04 35.92 6.48 25.36 5.16 10.66 A3.96 3.96 0 0 1 9.12 6.44 Z" fill="#22C55E" stroke="#22C55E"/></g><path d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z" fill="none" stroke="#FFC83D"/></g></g></svg>`,
  parts: {handset: null, mark: null},
  motion: [{verb: "ring", part: "handset", pivot: [21, 21.4], style: "rattle", amp: 7, cycles: 3, tone: "none", sfx: "phone-ring"}, {verb: "spin", part: "mark", pivot: [36.5, 36.5], turns: 1, duration: 700, sfx: "sparkle", delay: 150}],
};
