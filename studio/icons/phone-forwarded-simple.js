// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "phone-forwarded-simple",
  label: "Phone forwarded simple",
  group: "Calls & calendar",
  story: "Handset rattles, arrow darts",
  color: "#22C55E",
  accent: "#3F9BFF",
  body: "plastic",
  size: 0.7,
  simple: "phone-forwarded",
  line: `<g data-part="handset"><path class="s n" d="M22.51 34.8 L20.45 33.89 L18.48 32.82 L16.63 31.61 L14.89 30.25 L13.28 28.76 L11.79 27.13 L10.43 25.39 L9.22 23.52 L7.95 21.13 L6.89 18.59 L6.06 15.91 L5.55 13.57 L5.16 10.66 L5.22 9.67 L5.53 8.72 L6.06 7.88 L6.4 7.51 L7.21 6.93 L8.13 6.56 L8.62 6.47 L14.84 6.44 L18.36 14.8 L13.96 18.32 L15.11 20.46 L15.92 21.67 L16.81 22.83 L17.79 23.92 L18.83 24.95 L20.73 26.48 L22.36 27.54 L24.08 28.44 L27.6 24.04 L32.44 26.08 L32.25 26.9 L31.71 27.82 L31.34 28.84 L31.18 29.93 L30.89 30.16 L29.22 30.11 L27.97 30.21 L26.77 30.53 L25.66 31.07 L24.67 31.79 L24.29 32.24 L23.24 33.72 L23.04 34.28 Z"/><path d="M22.73 34.89 L20.65 33.99 L18.67 32.94 L16.81 31.74 L15.06 30.39 L13.43 28.91 L11.79 27.13 L10.43 25.39 L9.22 23.52 L8.56 22.35 L7.95 21.13 L7.39 19.88 L6.89 18.59 L6.45 17.27 L6.06 15.91 L5.51 13.34 L5.18 10.91 L5.15 10.41 L5.18 9.91 L5.34 9.18 L5.53 8.72 L5.91 8.07 L6.4 7.51 L6.99 7.06 L7.43 6.82 L8.13 6.56 L8.62 6.47 L14.84 6.44 L18.36 14.8 L13.96 18.32 L14.5 19.4 L15.23 20.66 L15.92 21.67 L16.81 22.83 L17.62 23.75 L18.65 24.78 L19.76 25.74 L20.73 26.48 L22.36 27.54 L24.08 28.44 L27.6 24.04 L32.57 26.13"/></g><g data-part="mark"><path class="liq" d="M29 36.5 H43.5 M37.5 30.5 L43.5 36.5 L37.5 42.5"/></g>`,
  glyph: `<g data-part="handset"><path class="b" d="M14.84 6.44 l3.52 8.36 l-4.4 3.52 c2.02 4.4 5.72 8.1 10.12 10.12 l3.52 -4.4 l8.36 3.52 v5.28 a3.96 3.96 0 0 1 -4.22 3.96 C17.04 35.92 6.48 25.36 5.16 10.66 A3.96 3.96 0 0 1 9.12 6.44 Z"/></g><path class="gap i" d="M29 36.5 H43.5"/><path class="gap i" d="M37.5 30.5 L43.5 36.5 L37.5 42.5"/><g data-part="mark"><path class="i" d="M29 36.5 H43.5"/><path class="i" d="M37.5 30.5 L43.5 36.5 L37.5 42.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="handset"><path d="M14.84 6.44 l3.52 8.36 l-4.4 3.52 c2.02 4.4 5.72 8.1 10.12 10.12 l3.52 -4.4 l8.36 3.52 v5.28 a3.96 3.96 0 0 1 -4.22 3.96 C17.04 35.92 6.48 25.36 5.16 10.66 A3.96 3.96 0 0 1 9.12 6.44 Z" fill="#22C55E" stroke="#22C55E"/></g><path d="M29 36.5 H43.5" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M37.5 30.5 L43.5 36.5 L37.5 42.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M29 36.5 H43.5" fill="none" stroke="#3F9BFF"/><path d="M37.5 30.5 L43.5 36.5 L37.5 42.5" fill="none" stroke="#3F9BFF"/></g></g></svg>`,
  parts: {handset: null, mark: null},
  motion: [{verb: "ring", part: "handset", pivot: [21, 21.4], style: "rattle", amp: 7, cycles: 3, tone: "none", sfx: "phone-ring"}, {part: "mark", verb: "slide", by: [3.4, 0], hold: 70, sfx: "glide", delay: 150}],
};
