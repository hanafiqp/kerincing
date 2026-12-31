// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "bell-check-simple",
  label: "Bell check simple",
  group: "Alerts & status",
  story: "Bell swings, check lands",
  color: "#FFB020",
  accent: "#2FC274",
  body: "metal",
  size: 0.8,
  simple: "bell-check",
  line: `<g data-part="bell"><path class="s" d="M35.2 29.39 L32.1 23.52 L32.1 16.84 L32.05 15.9 L31.93 14.99 L31.64 13.67 L31.21 12.41 L30.65 11.24 L29.96 10.14 L29.44 9.47 L28.86 8.84 L27.73 7.85 L27.02 7.36 L26.26 6.92 L24.83 6.29 L23.28 5.85 L21.61 5.62 L19.84 5.6 L18.15 5.8 L17.02 6.08 L15.74 6.54 L14.74 7.02 L13.64 7.72 L12.8 8.4 L11.9 9.31 L11.11 10.32 L10.45 11.43 L9.99 12.41 L9.62 13.45 L9.35 14.54 L9.17 15.67 L9.1 16.84 L9.1 23.52 L4.96 31.34 L24.32 31.34"/><g data-part="clapper"><path d="M16 37.32 L16.38 37.91 L16.98 38.58 L17.69 39.12 L18.5 39.52 L19.39 39.78 L20.35 39.9 L21.34 39.86 L22.27 39.67"/></g></g><g data-part="mark"><path class="liq" d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  glyph: `<g data-part="bell"><path class="b" d="M20.6 5.58 C13.7 5.58 9.1 10.64 9.1 17.08 L9.1 23.52 L4.96 31.34 L36.24 31.34 L32.1 23.52 L32.1 17.08 C32.1 10.64 27.5 5.58 20.6 5.58 Z"/><g data-part="clapper"><path class="i" d="M16 37.32 C16.92 38.98 18.58 39.9 20.6 39.9 C22.62 39.9 24.28 38.98 25.2 37.32"/></g></g><path class="gap i" d="M29.5 37 L34.5 42 L43.5 31.5"/><g data-part="mark"><path class="i" d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="bell"><path d="M20.6 5.58 C13.7 5.58 9.1 10.64 9.1 17.08 L9.1 23.52 L4.96 31.34 L36.24 31.34 L32.1 23.52 L32.1 17.08 C32.1 10.64 27.5 5.58 20.6 5.58 Z" fill="#FFB020" stroke="#FFB020"/><g data-part="clapper"><path d="M16 37.32 C16.92 38.98 18.58 39.9 20.6 39.9 C22.62 39.9 24.28 38.98 25.2 37.32" fill="none" stroke="#FFB020"/></g></g><path d="M29.5 37 L34.5 42 L43.5 31.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M29.5 37 L34.5 42 L43.5 31.5" fill="none" stroke="#2FC274"/></g></g></svg>`,
  parts: {bell: null, clapper: "bell", mark: null},
  motion: [{verb: "ring", part: "bell", pivot: [20.6, 7], amp: 9, cycles: 2, tone: "bell", pitch: 1180}, {verb: "pop", part: "mark", scale: 1.25, sfx: "success", delay: 150}],
};
