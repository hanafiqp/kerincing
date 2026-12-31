// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "two-factor-simple",
  label: "Two-factor sign-in simple",
  group: "Access",
  story: "Phone buzzes, shield confirms",
  color: "#4F7BFF",
  accent: "#35C77B",
  body: "plastic",
  size: 0.5,
  simple: "two-factor",
  line: `<g data-part="phone"><path class="s n" d="M23.5 43.5 L9.51 43.48 L8.09 43.12 L7.22 42.66 L6.13 41.67 L5.59 40.86 L5.1 39.48 L5 38.5 L5 9.5 L5.1 8.52 L5.59 7.14 L6.46 5.96 L7.64 5.09 L8.55 4.72 L9.51 4.52 L25.49 4.52 L26.45 4.72 L27.36 5.09 L28.17 5.63 L29.16 6.72 L29.62 7.59 L29.98 9.01 L30 14 L28.6 14.67 L25.76 15.79 L22.71 16.85 L21.16 17.54 L19.87 18.6 L18.91 19.95 L18.34 21.54 L18.19 23.27 L18.13 26.47 L18.25 32.2 L18.51 33.57 L18.8 34.93 L19.21 36.25 L20.27 38.83 L21.79 41.18 L22.67 42.29 Z"/><path d="M23.75 43.5 L10 43.5 L9.27 43.45 L8.79 43.35 L8.09 43.12 L7.22 42.66 L6.64 42.2 L6.3 41.86 L5.84 41.28 L5.59 40.86 L5.38 40.41 L5.15 39.71 L5.02 38.99 L5 38.5 L5 9.5 L5.1 8.52 L5.29 7.82 L5.59 7.14 L5.98 6.52 L6.46 5.96 L7.02 5.48 L7.64 5.09 L8.32 4.79 L9.02 4.6 L10 4.5 L25 4.5 L25.98 4.6 L26.45 4.72 L27.14 4.98 L27.57 5.21 L28.17 5.63 L28.7 6.14 L29.02 6.52 L29.41 7.14 L29.62 7.59 L29.9 8.52 L29.99 9.25 L30 14"/><path d="M14.5 36 H18"/></g><g data-part="shield"><path d="M34 19.5 L43.5 23 V30 C43.5 36 39.5 40.5 34 42.5 C28.5 40.5 24.5 36 24.5 30 V23 Z M30 30.5 L33 33.5 L38.5 27.5"/></g>`,
  glyph: `<g data-part="phone"><path class="b" d="M10 4.5 H25 A5 5 0 0 1 30 9.5 V38.5 A5 5 0 0 1 25 43.5 H10 A5 5 0 0 1 5 38.5 V9.5 A5 5 0 0 1 10 4.5 Z"/><path class="ko i" d="M14.5 36 H18"/></g><path class="gap b" d="M34 19.5 L43.5 23 V30 C43.5 36 39.5 40.5 34 42.5 C28.5 40.5 24.5 36 24.5 30 V23 Z"/><path class="gap i" d="M30 30.5 L33 33.5 L38.5 27.5"/><g data-part="shield"><path class="i" d="M34 19.5 L43.5 23 V30 C43.5 36 39.5 40.5 34 42.5 C28.5 40.5 24.5 36 24.5 30 V23 Z"/><path class="i" d="M30 30.5 L33 33.5 L38.5 27.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="phone"><path d="M10 4.5 H25 A5 5 0 0 1 30 9.5 V38.5 A5 5 0 0 1 25 43.5 H10 A5 5 0 0 1 5 38.5 V9.5 A5 5 0 0 1 10 4.5 Z" fill="#4F7BFF" stroke="#4F7BFF"/><path d="M14.5 36 H18" fill="none" stroke="#fff"/></g><path d="M34 19.5 L43.5 23 V30 C43.5 36 39.5 40.5 34 42.5 C28.5 40.5 24.5 36 24.5 30 V23 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M30 30.5 L33 33.5 L38.5 27.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="shield"><path d="M34 19.5 L43.5 23 V30 C43.5 36 39.5 40.5 34 42.5 C28.5 40.5 24.5 36 24.5 30 V23 Z" fill="none" stroke="#4F7BFF"/><path d="M30 30.5 L33 33.5 L38.5 27.5" fill="none" stroke="#4F7BFF"/></g></g></svg>`,
  parts: {phone: null, shield: null},
  motion: [{verb: "ring", sfx: "phone-ring", part: "phone", pivot: [17.5, 24], style: "swing", amp: 5, cycles: 1, tone: "none"}, {verb: "pop", sfx: "success", part: "shield", scale: 1.2, delay: 600, tone: "none"}],
};
