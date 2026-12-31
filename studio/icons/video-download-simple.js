// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "video-download-simple",
  label: "Video download simple",
  group: "Photo & film actions",
  story: "Camera shuts, arrow drops in",
  color: "#6366F1",
  accent: "#2FC274",
  body: "plastic",
  size: 0.9,
  simple: "video-download",
  line: `<g data-part="lens"><path class="s n" d="M25.11 32.4 L24.18 32.73 L23.2 32.84 L8.24 32.84 L7.26 32.73 L6.33 32.4 L5.9 32.17 L5.13 31.55 L4.8 31.18 L4.28 30.35 L3.95 29.42 L3.87 28.93 L3.84 14.36 L3.95 13.38 L4.28 12.45 L4.8 11.62 L5.5 10.92 L6.33 10.4 L6.79 10.21 L7.26 10.07 L8.24 9.96 L23.2 9.96 L24.18 10.07 L25.11 10.4 L25.94 10.92 L26.31 11.25 L26.64 11.62 L27.16 12.45 L27.35 12.91 L27.57 13.87 L27.6 27.95 L27.54 28.17 L27.33 28.26 L26.94 28.75 L26.74 28.85 L25.85 30.26 L25.41 31.42 L25.42 31.65 L25.28 32.03 L25.31 32.26 Z"/><path d="M25.11 32.4 L24.18 32.73 L23.2 32.84 L7.99 32.83 L7.26 32.73 L6.33 32.4 L5.69 32.03 L5.13 31.55 L4.65 30.99 L4.28 30.35 L3.95 29.42 L3.85 28.69 L3.85 14.11 L4.01 13.14 L4.39 12.23 L4.8 11.62 L5.13 11.25 L5.9 10.63 L6.79 10.21 L7.26 10.07 L7.99 9.97 L23.45 9.97 L24.18 10.07 L24.65 10.21 L25.11 10.4 L25.75 10.77 L26.48 11.43 L27.05 12.23 L27.35 12.91 L27.57 13.87 L27.6 27.95"/><path d="M27.6 18.76 L38.16 12.6 L38.16 21.28 M30.19 25.55 L27.6 24.04"/></g><g data-part="mark"><path class="liq" d="M36.5 27.6 V37.4 M31.6 33 L36.5 37.9 L41.4 33 M29.3 44.4 H43.7"/></g>`,
  glyph: `<g data-part="lens"><path class="b" d="M8.24 9.96 H23.2 A4.4 4.4 0 0 1 27.6 14.36 V28.44 A4.4 4.4 0 0 1 23.2 32.84 H8.24 A4.4 4.4 0 0 1 3.84 28.44 V14.36 A4.4 4.4 0 0 1 8.24 9.96 Z"/><path class="i" d="M27.6 18.76 L38.16 12.6 V30.2 L27.6 24.04"/></g><path class="gap i" d="M36.5 27.6 V37.4"/><path class="gap i" d="M31.6 33 L36.5 37.9 L41.4 33"/><path class="gap i" d="M29.3 44.4 H43.7"/><g data-part="mark"><path class="i" d="M36.5 27.6 V37.4"/><path class="i" d="M31.6 33 L36.5 37.9 L41.4 33"/><path class="i" d="M29.3 44.4 H43.7"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="lens"><path d="M8.24 9.96 H23.2 A4.4 4.4 0 0 1 27.6 14.36 V28.44 A4.4 4.4 0 0 1 23.2 32.84 H8.24 A4.4 4.4 0 0 1 3.84 28.44 V14.36 A4.4 4.4 0 0 1 8.24 9.96 Z" fill="#6366F1" stroke="#6366F1"/><path d="M27.6 18.76 L38.16 12.6 V30.2 L27.6 24.04" fill="none" stroke="#6366F1"/></g><path d="M36.5 27.6 V37.4" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M31.6 33 L36.5 37.9 L41.4 33" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M29.3 44.4 H43.7" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 27.6 V37.4" fill="none" stroke="#2FC274"/><path d="M31.6 33 L36.5 37.9 L41.4 33" fill="none" stroke="#2FC274"/><path d="M29.3 44.4 H43.7" fill="none" stroke="#2FC274"/></g></g></svg>`,
  parts: {lens: null, mark: null},
  motion: [{verb: "slide", part: "lens", by: [-3, 0], hold: 80, material: "switch"}, {verb: "slide", part: "mark", by: [0, 3.5], hold: 80, sfx: "drop", delay: 150}],
};
