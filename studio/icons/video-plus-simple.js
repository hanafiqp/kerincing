// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "video-plus-simple",
  label: "Video plus simple",
  group: "Basic devices",
  story: "Camera shuts, plus spins in",
  color: "#6366F1",
  accent: "#FFC83D",
  body: "plastic",
  size: 0.9,
  simple: "video-plus",
  line: `<g data-part="lens"><path class="s n" d="M24.18 32.73 L23.2 32.84 L7.75 32.81 L7.26 32.73 L6.33 32.4 L5.5 31.88 L4.8 31.18 L4.28 30.35 L4.09 29.89 L3.95 29.42 L3.84 28.44 L3.87 13.87 L3.95 13.38 L4.28 12.45 L4.8 11.62 L5.5 10.92 L6.33 10.4 L6.79 10.21 L7.26 10.07 L8.24 9.96 L23.69 9.99 L24.18 10.07 L25.11 10.4 L25.94 10.92 L26.64 11.62 L27.16 12.45 L27.35 12.91 L27.57 13.87 L27.6 14.36 L27.57 28.93 L27.35 29.89 L26.94 30.66 L25.97 31.17 L25.91 31.29 L25.46 31.54 L24.4 32.65 Z"/><path d="M24.18 32.73 L23.2 32.84 L7.99 32.83 L7.26 32.73 L6.33 32.4 L5.69 32.03 L4.96 31.37 L4.51 30.78 L4.17 30.12 L3.95 29.42 L3.85 28.69 L3.84 14.36 L3.95 13.38 L4.28 12.45 L4.8 11.62 L5.5 10.92 L6.11 10.51 L6.56 10.29 L7.26 10.07 L7.99 9.97 L23.2 9.96 L24.18 10.07 L24.88 10.29 L25.54 10.63 L26.13 11.08 L26.64 11.62 L27.16 12.45 L27.49 13.38 L27.59 14.11 L27.59 28.69 L27.43 29.66 L27.05 30.57"/><path d="M27.6 18.76 L38.16 12.6 L38.16 23.26 M31.05 26.05 L27.6 24.04"/></g><g data-part="mark"><path class="liq" d="M36.5 29.5 V43.5 M29.5 36.5 H43.5"/></g>`,
  glyph: `<g data-part="lens"><path class="b" d="M8.24 9.96 H23.2 A4.4 4.4 0 0 1 27.6 14.36 V28.44 A4.4 4.4 0 0 1 23.2 32.84 H8.24 A4.4 4.4 0 0 1 3.84 28.44 V14.36 A4.4 4.4 0 0 1 8.24 9.96 Z"/><path class="i" d="M27.6 18.76 L38.16 12.6 V30.2 L27.6 24.04"/></g><path class="gap i" d="M36.5 29.5 V43.5"/><path class="gap i" d="M29.5 36.5 H43.5"/><g data-part="mark"><path class="i" d="M36.5 29.5 V43.5"/><path class="i" d="M29.5 36.5 H43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="lens"><path d="M8.24 9.96 H23.2 A4.4 4.4 0 0 1 27.6 14.36 V28.44 A4.4 4.4 0 0 1 23.2 32.84 H8.24 A4.4 4.4 0 0 1 3.84 28.44 V14.36 A4.4 4.4 0 0 1 8.24 9.96 Z" fill="#6366F1" stroke="#6366F1"/><path d="M27.6 18.76 L38.16 12.6 V30.2 L27.6 24.04" fill="none" stroke="#6366F1"/></g><path d="M36.5 29.5 V43.5" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 29.5 V43.5" fill="none" stroke="#FFC83D"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#FFC83D"/></g></g></svg>`,
  parts: {lens: null, mark: null},
  motion: [{verb: "slide", part: "lens", by: [-3, 0], hold: 80, material: "switch", sfx: "touch"}, {verb: "spin", part: "mark", pivot: [36.5, 36.5], turns: 1, duration: 520, sfx: "add", delay: 150}],
};
