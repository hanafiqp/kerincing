// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "video-star-simple",
  label: "Video star simple",
  group: "Photo & film actions",
  story: "Camera shuts, star twirls",
  color: "#6366F1",
  accent: "#FFC83D",
  body: "plastic",
  size: 0.9,
  simple: "video-star",
  line: `<g data-part="lens"><path class="s n" d="M22.2 32.84 L7.75 32.81 L7.26 32.73 L6.33 32.4 L5.5 31.88 L4.8 31.18 L4.28 30.35 L3.95 29.42 L3.87 28.93 L3.84 14.36 L3.95 13.38 L4.28 12.45 L4.8 11.62 L5.5 10.92 L6.33 10.4 L6.79 10.21 L7.26 10.07 L8.24 9.96 L23.2 9.96 L24.18 10.07 L25.11 10.4 L25.94 10.92 L26.64 11.62 L27.16 12.45 L27.35 12.91 L27.57 13.87 L27.6 27.95 L27.5 28.21 L26.55 28.41 L25.99 28.65 L24.88 29.23 L24.43 29.62 L23.55 30.47 L23.43 30.74 L23.03 31.21 L22.74 31.74 L22.48 32.6 Z"/><path d="M22.2 32.84 L7.75 32.81 L6.79 32.59 L6.11 32.29 L5.31 31.72 L4.8 31.18 L4.39 30.57 L4.09 29.89 L3.95 29.42 L3.85 28.69 L3.84 14.36 L3.95 13.38 L4.28 12.45 L4.8 11.62 L5.31 11.08 L5.9 10.63 L6.56 10.29 L7.26 10.07 L8.24 9.96 L23.45 9.97 L24.18 10.07 L24.88 10.29 L25.54 10.63 L25.94 10.92 L26.64 11.62 L27.05 12.23 L27.35 12.91 L27.57 13.87 L27.6 27.95"/><path d="M27.6 18.76 L38.16 12.6 L38.16 22.27 M30.62 25.8 L27.6 24.04"/></g><g data-part="mark"><path class="s ac" d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z"/></g>`,
  glyph: `<g data-part="lens"><path class="b" d="M8.24 9.96 H23.2 A4.4 4.4 0 0 1 27.6 14.36 V28.44 A4.4 4.4 0 0 1 23.2 32.84 H8.24 A4.4 4.4 0 0 1 3.84 28.44 V14.36 A4.4 4.4 0 0 1 8.24 9.96 Z"/><path class="i" d="M27.6 18.76 L38.16 12.6 V30.2 L27.6 24.04"/></g><path class="gap b" d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z"/><g data-part="mark"><path class="i" d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="lens"><path d="M8.24 9.96 H23.2 A4.4 4.4 0 0 1 27.6 14.36 V28.44 A4.4 4.4 0 0 1 23.2 32.84 H8.24 A4.4 4.4 0 0 1 3.84 28.44 V14.36 A4.4 4.4 0 0 1 8.24 9.96 Z" fill="#6366F1" stroke="#6366F1"/><path d="M27.6 18.76 L38.16 12.6 V30.2 L27.6 24.04" fill="none" stroke="#6366F1"/></g><path d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z" fill="none" stroke="#FFC83D"/></g></g></svg>`,
  parts: {lens: null, mark: null},
  motion: [{verb: "slide", part: "lens", by: [-3, 0], hold: 80, material: "switch"}, {verb: "spin", part: "mark", pivot: [36.5, 36.5], turns: 1, duration: 700, sfx: "sparkle", delay: 150}],
};
