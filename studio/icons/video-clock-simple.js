// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "video-clock-simple",
  label: "Video clock simple",
  group: "Photo & film actions",
  story: "Camera shuts, hands tick",
  color: "#6366F1",
  accent: "#FFC83D",
  body: "plastic",
  size: 0.9,
  simple: "video-clock",
  line: `<g data-part="lens"><path class="s n" d="M19.71 32.84 L7.75 32.81 L7.26 32.73 L6.33 32.4 L5.5 31.88 L4.8 31.18 L4.28 30.35 L4.09 29.89 L3.95 29.42 L3.84 28.44 L3.84 14.36 L3.95 13.38 L4.28 12.45 L4.51 12.02 L5.13 11.25 L5.9 10.63 L6.33 10.4 L7.26 10.07 L8.24 9.96 L23.69 9.99 L24.18 10.07 L25.11 10.4 L25.94 10.92 L26.64 11.62 L27.16 12.45 L27.35 12.91 L27.57 13.87 L27.6 21.16 L27.29 21.79 L25.85 22.74 L24.11 24.25 L23.34 25.1 L22.3 26.47 L21.42 27.95 L20.71 29.53 L20.19 31.17 L19.94 32.29 Z"/><path d="M19.71 32.84 L7.75 32.81 L6.79 32.59 L5.9 32.17 L5.31 31.72 L4.65 30.99 L4.28 30.35 L4.09 29.89 L3.95 29.42 L3.85 28.69 L3.84 15.84 L3.85 14.11 L3.95 13.38 L4.28 12.45 L4.65 11.81 L5.31 11.08 L6.11 10.51 L7.02 10.13 L7.99 9.97 L23.2 9.96 L24.18 10.07 L24.88 10.29 L25.75 10.77 L26.31 11.25 L26.64 11.62 L27.16 12.45 L27.49 13.38 L27.6 14.36 L27.6 21.28"/><path d="M27.6 18.76 L38.16 12.6 L38.16 19.79"/></g><g data-part="mark"><path class="s ac" d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z"/><g data-part="hands"><path d="M35 30.8 V35.4 L38 37.4"/></g></g>`,
  glyph: `<g data-part="lens"><path class="b" d="M8.24 9.96 H23.2 A4.4 4.4 0 0 1 27.6 14.36 V28.44 A4.4 4.4 0 0 1 23.2 32.84 H8.24 A4.4 4.4 0 0 1 3.84 28.44 V14.36 A4.4 4.4 0 0 1 8.24 9.96 Z"/><path class="i" d="M27.6 18.76 L38.16 12.6 V30.2 L27.6 24.04"/></g><path class="gap b" d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z"/><path class="gap i" d="M35 30.8 V35.4 L38 37.4"/><g data-part="mark"><path class="i" d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z"/><g data-part="hands"><path class="i" d="M35 30.8 V35.4 L38 37.4"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="lens"><path d="M8.24 9.96 H23.2 A4.4 4.4 0 0 1 27.6 14.36 V28.44 A4.4 4.4 0 0 1 23.2 32.84 H8.24 A4.4 4.4 0 0 1 3.84 28.44 V14.36 A4.4 4.4 0 0 1 8.24 9.96 Z" fill="#6366F1" stroke="#6366F1"/><path d="M27.6 18.76 L38.16 12.6 V30.2 L27.6 24.04" fill="none" stroke="#6366F1"/></g><path d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M35 30.8 V35.4 L38 37.4" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z" fill="none" stroke="#FFC83D"/><g data-part="hands"><path d="M35 30.8 V35.4 L38 37.4" fill="none" stroke="#FFC83D"/></g></g></g></svg>`,
  parts: {lens: null, mark: null, hands: "mark"},
  motion: [{verb: "slide", part: "lens", by: [-3, 0], hold: 80, material: "switch"}, {verb: "spin", part: "hands", pivot: [35.9, 35.9], style: "tick", step: 90, steps: 4, delay: 50}],
};
