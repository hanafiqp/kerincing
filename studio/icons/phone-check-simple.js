// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "phone-check-simple",
  label: "Phone check simple",
  group: "Calls & calendar",
  story: "Handset rattles, check lands",
  color: "#22C55E",
  accent: "#FFC83D",
  body: "plastic",
  size: 0.7,
  simple: "phone-check",
  line: `<g data-part="handset"><path class="s n" d="M23.37 35.12 L21.67 34.46 L19.65 33.48 L17.73 32.35 L15.92 31.08 L14.56 29.96 L12.97 28.44 L11.51 26.79 L10.18 25.02 L8.99 23.13 L7.95 21.13 L7.05 19.03 L6.31 16.82 L5.64 14.05 L5.21 11.15 L5.16 10.16 L5.22 9.67 L5.53 8.72 L6.06 7.88 L6.4 7.51 L7.21 6.93 L8.13 6.56 L9.12 6.44 L14.84 6.44 L18.36 14.8 L13.96 18.32 L14.62 19.62 L15.37 20.87 L16.21 22.06 L17.13 23.2 L18.48 24.61 L19.57 25.59 L20.73 26.48 L21.94 27.29 L24.08 28.44 L27.6 24.04 L35.96 27.56 L35.96 30.44 L35.68 30.91 L35.15 31.42 L34.34 32.46 L34.11 32.59 L33.34 31.89 L32.61 31.42 L31.11 30.84 L29.6 30.67 L28.81 30.68 L27.34 31.02 L26.06 31.7 L25.43 32.12 L24.41 33.19 L23.7 34.45 Z"/><path d="M23.37 35.12 L21.06 34.18 L18.87 33.05 L16.81 31.74 L14.89 30.25 L13.12 28.6 L11.51 26.79 L10.05 24.84 L8.77 22.74 L8.04 21.34 L7.39 19.88 L6.81 18.37 L6.38 17.04 L5.95 15.45 L5.6 13.81 L5.32 12.13 L5.16 10.66 L5.18 9.91 L5.27 9.42 L5.53 8.72 L5.77 8.28 L6.06 7.88 L6.59 7.35 L7.21 6.93 L7.66 6.72 L8.13 6.56 L8.87 6.45 L14.84 6.44 L18.36 14.8 L13.96 18.32 L14.98 20.25 L15.64 21.27 L16.35 22.26 L17.79 23.92 L18.65 24.78 L19.57 25.59 L20.73 26.48 L21.74 27.17 L23 27.9 L24.08 28.44 L27.6 24.04 L35.96 27.56 L35.96 30.44"/></g><g data-part="mark"><path class="liq" d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  glyph: `<g data-part="handset"><path class="b" d="M14.84 6.44 l3.52 8.36 l-4.4 3.52 c2.02 4.4 5.72 8.1 10.12 10.12 l3.52 -4.4 l8.36 3.52 v5.28 a3.96 3.96 0 0 1 -4.22 3.96 C17.04 35.92 6.48 25.36 5.16 10.66 A3.96 3.96 0 0 1 9.12 6.44 Z"/></g><path class="gap i" d="M29.5 37 L34.5 42 L43.5 31.5"/><g data-part="mark"><path class="i" d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="handset"><path d="M14.84 6.44 l3.52 8.36 l-4.4 3.52 c2.02 4.4 5.72 8.1 10.12 10.12 l3.52 -4.4 l8.36 3.52 v5.28 a3.96 3.96 0 0 1 -4.22 3.96 C17.04 35.92 6.48 25.36 5.16 10.66 A3.96 3.96 0 0 1 9.12 6.44 Z" fill="#22C55E" stroke="#22C55E"/></g><path d="M29.5 37 L34.5 42 L43.5 31.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M29.5 37 L34.5 42 L43.5 31.5" fill="none" stroke="#FFC83D"/></g></g></svg>`,
  parts: {handset: null, mark: null},
  motion: [{verb: "ring", part: "handset", pivot: [21, 21.4], style: "rattle", amp: 7, cycles: 3, tone: "none", sfx: "phone-ring"}, {verb: "pop", part: "mark", scale: 1.35, sfx: "success", delay: 150}],
};
