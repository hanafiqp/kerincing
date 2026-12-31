// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "phone-warning-simple",
  label: "Phone warning simple",
  group: "Calls & robots",
  story: "Handset rattles, warning wobbles",
  color: "#22C55E",
  accent: "#FFC83D",
  body: "plastic",
  size: 0.7,
  simple: "phone-warning",
  line: `<g data-part="handset"><path class="s n" d="M29.78 36.62 L26.95 36.14 L24.24 35.42 L21.67 34.46 L19.25 33.27 L16.99 31.86 L14.89 30.25 L12.97 28.44 L11.23 26.45 L9.45 23.9 L7.95 21.13 L6.74 18.15 L5.84 14.99 L5.32 12.13 L5.16 10.16 L5.34 9.18 L5.53 8.72 L6.06 7.88 L6.78 7.2 L7.66 6.72 L8.62 6.47 L14.84 6.44 L18.36 14.8 L13.96 18.32 L15.11 20.46 L16.5 22.45 L17.45 23.57 L18.48 24.61 L20.34 26.19 L22.36 27.54 L24.08 28.44 L27.6 24.04 L30.68 25.34 L30.28 26.79 L30.15 28.31 L30.14 36.38 Z"/><path d="M30.03 36.65 L27.65 36.29 L25.13 35.69 L22.73 34.89 L20.45 33.89 L18.29 32.71 L16.27 31.35 L14.39 29.82 L12.67 28.12 L11.09 26.27 L9.69 24.28 L8.45 22.15 L7.39 19.88 L6.52 17.49 L5.84 14.99 L5.36 12.37 L5.16 10.66 L5.16 10.16 L5.22 9.67 L5.34 9.18 L5.53 8.72 L5.91 8.07 L6.22 7.69 L6.59 7.35 L7.21 6.93 L7.66 6.72 L8.13 6.56 L8.87 6.45 L14.84 6.44 L18.36 14.8 L13.96 18.32 L14.5 19.4 L15.23 20.66 L15.92 21.67 L16.81 22.83 L17.62 23.75 L18.48 24.61 L20.14 26.05 L21.13 26.76 L22.15 27.42 L24.08 28.44 L27.6 24.04 L30.54 25.28"/></g><g data-part="mark"><path class="liq" d="M36.5 28.2 V37"/><circle class="pt ac" cx="36.5" cy="43.4" r="2.5"/></g>`,
  glyph: `<g data-part="handset"><path class="b" d="M14.84 6.44 l3.52 8.36 l-4.4 3.52 c2.02 4.4 5.72 8.1 10.12 10.12 l3.52 -4.4 l8.36 3.52 v5.28 a3.96 3.96 0 0 1 -4.22 3.96 C17.04 35.92 6.48 25.36 5.16 10.66 A3.96 3.96 0 0 1 9.12 6.44 Z"/></g><path class="gap i" d="M36.5 28.2 V37"/><path class="gap b" d="M39 43.4 A2.5 2.5 0 0 1 36.5 45.9 A2.5 2.5 0 0 1 34 43.4 A2.5 2.5 0 0 1 36.5 40.9 A2.5 2.5 0 0 1 39 43.4 Z"/><g data-part="mark"><path class="i" d="M36.5 28.2 V37"/><circle class="pt" cx="36.5" cy="43.4" r="2.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="handset"><path d="M14.84 6.44 l3.52 8.36 l-4.4 3.52 c2.02 4.4 5.72 8.1 10.12 10.12 l3.52 -4.4 l8.36 3.52 v5.28 a3.96 3.96 0 0 1 -4.22 3.96 C17.04 35.92 6.48 25.36 5.16 10.66 A3.96 3.96 0 0 1 9.12 6.44 Z" fill="#22C55E" stroke="#22C55E"/></g><path d="M36.5 28.2 V37" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M39 43.4 A2.5 2.5 0 0 1 36.5 45.9 A2.5 2.5 0 0 1 34 43.4 A2.5 2.5 0 0 1 36.5 40.9 A2.5 2.5 0 0 1 39 43.4 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 28.2 V37" fill="none" stroke="#FFC83D"/><circle cx="36.5" cy="43.4" r="2.5" fill="#FFC83D"/></g></g></svg>`,
  parts: {handset: null, mark: null},
  motion: [{verb: "ring", part: "handset", pivot: [21, 21.4], style: "rattle", amp: 7, cycles: 3, tone: "none", sfx: "phone-ring"}, {verb: "ring", part: "mark", pivot: [36.5, 36.5], amp: 15, cycles: 3, tone: "none", sfx: "alert", delay: 150}],
};
