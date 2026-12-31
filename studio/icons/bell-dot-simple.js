// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "bell-dot-simple",
  label: "Bell dot simple",
  group: "Alerts & status",
  story: "Bell swings, dot blinks",
  color: "#FFB020",
  accent: "#FF5263",
  body: "metal",
  size: 0.8,
  simple: "bell-dot",
  line: `<g data-part="bell"><path class="s n" d="M32.79 24.82 L32.1 23.52 L32.07 16.15 L31.81 14.35 L31.31 12.67 L30.37 10.75 L29.08 9.07 L28.16 8.19 L27.49 7.67 L26.01 6.79 L24.79 6.27 L23.47 5.89 L22.08 5.66 L21.1 5.59 L20.1 5.59 L18.65 5.72 L17.28 6 L16 6.43 L15.19 6.79 L14.06 7.43 L13.04 8.19 L12.12 9.07 L11.31 10.04 L10.62 11.11 L10.05 12.27 L9.61 13.5 L9.23 15.24 L9.11 16.61 L9.1 23.52 L4.96 31.34 L25.81 31.34 L26.13 31.07 L26.71 30.09 L27.63 28.87 L28.98 27.54 L30.53 26.44 L31.54 25.9 L32.6 25.47 Z"/><path d="M32.91 25.04 L32.1 23.52 L32.08 16.37 L31.93 14.99 L31.64 13.67 L31.37 12.82 L31.04 12.01 L30.65 11.24 L30.21 10.5 L29.71 9.8 L29.16 9.15 L28.07 8.12 L27.2 7.48 L26.46 7.02 L25.46 6.54 L24.62 6.21 L23.51 5.9 L22.57 5.72 L21.36 5.6 L20.35 5.58 L19.35 5.64 L18.15 5.8 L17.24 6.01 L16.15 6.37 L15.33 6.72 L14.36 7.24 L13.64 7.72 L12.8 8.4 L12.19 8.99 L11.62 9.63 L11.11 10.32 L10.65 11.05 L10.25 11.81 L9.91 12.62 L9.45 14.1 L9.2 15.44 L9.11 16.61 L9.1 23.52 L4.96 31.34 L25.81 31.34"/><path d="M16 37.32 L16.25 37.72 L16.67 38.26 L17.15 38.73 L17.69 39.12 L18.29 39.43 L18.93 39.67 L20.1 39.88 L21.34 39.86 L22.04 39.73 L22.7 39.52 L23.31 39.23 L23.87 38.87 L24.38 38.42 L24.68 38.09"/></g><g data-part="mark"><circle class="pt ac" cx="36.5" cy="36.5" r="5.4"/></g>`,
  glyph: `<g data-part="bell"><path class="b" d="M20.6 5.58 C13.7 5.58 9.1 10.64 9.1 17.08 L9.1 23.52 L4.96 31.34 L36.24 31.34 L32.1 23.52 L32.1 17.08 C32.1 10.64 27.5 5.58 20.6 5.58 Z"/><path class="i" d="M16 37.32 C16.92 38.98 18.58 39.9 20.6 39.9 C22.62 39.9 24.28 38.98 25.2 37.32"/></g><path class="gap b" d="M41.9 36.5 A5.4 5.4 0 0 1 36.5 41.9 A5.4 5.4 0 0 1 31.1 36.5 A5.4 5.4 0 0 1 36.5 31.1 A5.4 5.4 0 0 1 41.9 36.5 Z"/><g data-part="mark"><circle class="pt" cx="36.5" cy="36.5" r="5.4"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="bell"><path d="M20.6 5.58 C13.7 5.58 9.1 10.64 9.1 17.08 L9.1 23.52 L4.96 31.34 L36.24 31.34 L32.1 23.52 L32.1 17.08 C32.1 10.64 27.5 5.58 20.6 5.58 Z" fill="#FFB020" stroke="#FFB020"/><path d="M16 37.32 C16.92 38.98 18.58 39.9 20.6 39.9 C22.62 39.9 24.28 38.98 25.2 37.32" fill="none" stroke="#FFB020"/></g><path d="M41.9 36.5 A5.4 5.4 0 0 1 36.5 41.9 A5.4 5.4 0 0 1 31.1 36.5 A5.4 5.4 0 0 1 36.5 31.1 A5.4 5.4 0 0 1 41.9 36.5 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><circle cx="36.5" cy="36.5" r="5.4" fill="#FF5263"/></g></g></svg>`,
  parts: {bell: null, mark: null},
  motion: [{verb: "ring", part: "bell", pivot: [20.6, 7], amp: 9, cycles: 2, tone: "bell", pitch: 1180}, {verb: "pop", part: "mark", scale: 1.4, beats: 2, gap: 220, sfx: "ping", delay: 150}],
};
