// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "video-code-simple",
  label: "Video code simple",
  group: "Photo & film actions",
  story: "Camera shuts, brackets type",
  color: "#6366F1",
  accent: "#FFC83D",
  body: "plastic",
  size: 0.9,
  simple: "video-code",
  line: `<g data-part="lens"><path class="s n" d="M23.2 32.84 L7.75 32.81 L7.26 32.73 L6.33 32.4 L5.5 31.88 L4.8 31.18 L4.28 30.35 L3.95 29.42 L3.87 28.93 L3.84 14.36 L3.95 13.38 L4.28 12.45 L4.51 12.02 L5.13 11.25 L5.5 10.92 L6.33 10.4 L7.26 10.07 L7.75 9.99 L23.2 9.96 L24.18 10.07 L25.11 10.4 L25.94 10.92 L26.64 11.62 L27.16 12.45 L27.35 12.91 L27.57 13.87 L27.6 14.36 L27.6 27.47 L27.52 28.13 L26.67 29.1 L26.44 29.25 L26.14 29.68 L25.55 30.24 L25.42 30.47 L24.99 30.84 L24.87 31.09 L23.7 32.4 L23.43 32.61 Z"/><path d="M23.2 32.84 L7.99 32.83 L7.26 32.73 L6.33 32.4 L5.69 32.03 L4.96 31.37 L4.51 30.78 L4.17 30.12 L3.95 29.42 L3.85 28.69 L3.84 14.36 L3.95 13.38 L4.17 12.68 L4.51 12.02 L4.96 11.43 L5.5 10.92 L6.33 10.4 L7.26 10.07 L7.99 9.97 L23.45 9.97 L24.18 10.07 L24.65 10.21 L25.11 10.4 L25.75 10.77 L26.48 11.43 L27.05 12.23 L27.35 12.91 L27.57 13.87 L27.6 27.7"/><path d="M27.6 18.76 L38.16 12.6 L38.16 24.99 M30.19 25.55 L27.6 24.04"/></g><g data-part="mark"><path class="liq" d="M33 31.5 L28.5 36.5 L33 41.5 M39.5 31.5 L44 36.5 L39.5 41.5"/></g>`,
  glyph: `<g data-part="lens"><path class="b" d="M8.24 9.96 H23.2 A4.4 4.4 0 0 1 27.6 14.36 V28.44 A4.4 4.4 0 0 1 23.2 32.84 H8.24 A4.4 4.4 0 0 1 3.84 28.44 V14.36 A4.4 4.4 0 0 1 8.24 9.96 Z"/><path class="i" d="M27.6 18.76 L38.16 12.6 V30.2 L27.6 24.04"/></g><path class="gap b" d="M28.5 36.5 L33 31.5 H39.5 L44 36.5 L39.5 41.5 H33 Z"/><path class="gap i" d="M33 31.5 L28.5 36.5 L33 41.5"/><path class="gap i" d="M39.5 31.5 L44 36.5 L39.5 41.5"/><g data-part="mark"><path class="i" d="M33 31.5 L28.5 36.5 L33 41.5"/><path class="i" d="M39.5 31.5 L44 36.5 L39.5 41.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="lens"><path d="M8.24 9.96 H23.2 A4.4 4.4 0 0 1 27.6 14.36 V28.44 A4.4 4.4 0 0 1 23.2 32.84 H8.24 A4.4 4.4 0 0 1 3.84 28.44 V14.36 A4.4 4.4 0 0 1 8.24 9.96 Z" fill="#6366F1" stroke="#6366F1"/><path d="M27.6 18.76 L38.16 12.6 V30.2 L27.6 24.04" fill="none" stroke="#6366F1"/></g><path d="M28.5 36.5 L33 31.5 H39.5 L44 36.5 L39.5 41.5 H33 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M33 31.5 L28.5 36.5 L33 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M39.5 31.5 L44 36.5 L39.5 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M33 31.5 L28.5 36.5 L33 41.5" fill="none" stroke="#FFC83D"/><path d="M39.5 31.5 L44 36.5 L39.5 41.5" fill="none" stroke="#FFC83D"/></g></g></svg>`,
  parts: {lens: null, mark: null},
  motion: [{verb: "slide", part: "lens", by: [-3, 0], hold: 80, material: "switch"}, {verb: "pop", part: "mark", scale: 1.18, sfx: "pair", beats: 2, gap: 190, delay: 150}],
};
