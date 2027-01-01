// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "shield-code-simple",
  label: "Shield code simple",
  group: "Money actions",
  story: "Shield takes a hit, brackets type",
  color: "#6C8CFF",
  body: "metal",
  size: 1.5,
  simple: "shield-code",
  line: `<g data-part="shield"><path class="s n" d="M22.23 37.92 L20 38.88 L19.54 38.7 L17.34 37.71 L15.28 36.53 L13.38 35.18 L11.66 33.66 L10.42 32.32 L9.31 30.88 L8.36 29.34 L7.74 28.12 L7.05 26.42 L6.65 25.08 L6.27 23.21 L6.11 21.75 L6.05 9.45 L20 4.32 L33.95 9.45 L33.93 21.26 L33.73 23.21 L33.35 25.08 L31.96 25.19 L30.61 25.57 L30 25.91 L28.83 26.69 L26.46 29.22 L26.06 29.79 L25.52 30.28 L25.1 30.86 L24.52 31.38 L23.04 33.26 L22.36 34.73 L22.18 35.52 L22.16 37.12 Z"/><path d="M22.23 37.92 L20 38.88 L17.77 37.92 L15.68 36.78 L14.5 36.01 L13.38 35.18 L12.32 34.29 L11.49 33.5 L10.56 32.49 L9.85 31.61 L9.06 30.51 L8.47 29.54 L7.64 27.92 L6.98 26.2 L6.49 24.39 L6.2 22.73 L6.09 21.51 L6.05 20.5 L6.05 9.45 L20 4.32 L33.95 9.45 L33.94 21.01 L33.77 22.97 L33.61 23.92 L33.35 25.08"/></g><g data-part="mark"><path d="M33 31.5 L28.5 36.5 L33 41.5 M39.5 31.5 L44 36.5 L39.5 41.5"/></g>`,
  glyph: `<g data-part="shield"><path class="b" d="M20 4.32 L33.95 9.45 V20.25 C33.95 29.25 28.1 35.82 20 38.88 C11.9 35.82 6.05 29.25 6.05 20.25 V9.45 Z"/></g><path class="gap b" d="M28.5 36.5 L33 31.5 H39.5 L44 36.5 L39.5 41.5 H33 Z"/><path class="gap i" d="M33 31.5 L28.5 36.5 L33 41.5"/><path class="gap i" d="M39.5 31.5 L44 36.5 L39.5 41.5"/><g data-part="mark"><path class="i" d="M33 31.5 L28.5 36.5 L33 41.5"/><path class="i" d="M39.5 31.5 L44 36.5 L39.5 41.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="shield"><path d="M20 4.32 L33.95 9.45 V20.25 C33.95 29.25 28.1 35.82 20 38.88 C11.9 35.82 6.05 29.25 6.05 20.25 V9.45 Z" fill="#6C8CFF" stroke="#6C8CFF"/></g><path d="M28.5 36.5 L33 31.5 H39.5 L44 36.5 L39.5 41.5 H33 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M33 31.5 L28.5 36.5 L33 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M39.5 31.5 L44 36.5 L39.5 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M33 31.5 L28.5 36.5 L33 41.5" fill="none" stroke="#6C8CFF"/><path d="M39.5 31.5 L44 36.5 L39.5 41.5" fill="none" stroke="#6C8CFF"/></g></g></svg>`,
  parts: {shield: null, mark: null},
  motion: [{verb: "press", part: "shield", depth: 2, sfx: "clink"}, {verb: "pop", part: "mark", scale: 1.18, sfx: "pair", beats: 2, gap: 190, delay: 150}],
};
