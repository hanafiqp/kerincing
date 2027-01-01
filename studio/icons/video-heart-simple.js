// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "video-heart-simple",
  label: "Video heart simple",
  group: "Photo & film actions",
  story: "Camera shuts, heart beats",
  color: "#6366F1",
  accent: "#FF5C93",
  body: "plastic",
  size: 0.9,
  simple: "video-heart",
  line: `<g data-part="lens"><path class="s n" d="M23.2 32.84 L7.75 32.81 L7.26 32.73 L6.33 32.4 L5.5 31.88 L4.8 31.18 L4.28 30.35 L3.95 29.42 L3.87 28.93 L3.84 14.36 L3.95 13.38 L4.28 12.45 L4.51 12.02 L5.13 11.25 L5.5 10.92 L6.33 10.4 L7.26 10.07 L7.75 9.99 L23.2 9.96 L24.18 10.07 L25.11 10.4 L25.94 10.92 L26.64 11.62 L27.16 12.45 L27.35 12.91 L27.57 13.87 L27.6 26.5 L27.45 26.81 L26.1 28.1 L25.82 28.26 L24.86 29.49 L24.35 30.28 L24.27 30.6 L23.7 31.7 L23.67 32.03 L23.43 32.6 Z"/><path d="M23.2 32.84 L7.99 32.83 L7.26 32.73 L6.33 32.4 L5.69 32.03 L4.96 31.37 L4.39 30.57 L4.09 29.89 L3.9 29.18 L3.84 28.44 L3.85 14.11 L3.95 13.38 L4.09 12.91 L4.28 12.45 L4.65 11.81 L5.31 11.08 L6.11 10.51 L7.02 10.13 L7.99 9.97 L23.45 9.97 L24.18 10.07 L24.65 10.21 L25.54 10.63 L26.31 11.25 L26.93 12.02 L27.35 12.91 L27.57 13.87 L27.6 26.46"/><path d="M27.6 18.76 L38.16 12.6 L38.16 24.75 M29.97 25.42 L27.6 24.04"/></g><g data-part="mark"><path class="s ac" d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z"/></g>`,
  glyph: `<g data-part="lens"><path class="b" d="M8.24 9.96 H23.2 A4.4 4.4 0 0 1 27.6 14.36 V28.44 A4.4 4.4 0 0 1 23.2 32.84 H8.24 A4.4 4.4 0 0 1 3.84 28.44 V14.36 A4.4 4.4 0 0 1 8.24 9.96 Z"/><path class="i" d="M27.6 18.76 L38.16 12.6 V30.2 L27.6 24.04"/></g><path class="gap b" d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z"/><g data-part="mark"><path class="i" d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="lens"><path d="M8.24 9.96 H23.2 A4.4 4.4 0 0 1 27.6 14.36 V28.44 A4.4 4.4 0 0 1 23.2 32.84 H8.24 A4.4 4.4 0 0 1 3.84 28.44 V14.36 A4.4 4.4 0 0 1 8.24 9.96 Z" fill="#6366F1" stroke="#6366F1"/><path d="M27.6 18.76 L38.16 12.6 V30.2 L27.6 24.04" fill="none" stroke="#6366F1"/></g><path d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z" fill="none" stroke="#FF5C93"/></g></g></svg>`,
  parts: {lens: null, mark: null},
  motion: [{verb: "slide", part: "lens", by: [-3, 0], hold: 80, material: "switch"}, {verb: "pop", part: "mark", scale: 1.28, beats: 2, gap: 190, tone: "beat", delay: 150}],
};
