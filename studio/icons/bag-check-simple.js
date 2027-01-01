// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "bag-check-simple",
  label: "Bag check simple",
  group: "Basic shopping",
  story: "Swings, then pops",
  color: "#FF8A3D",
  accent: "#2FC274",
  body: "paper",
  size: 1.3,
  simple: "bag-check",
  line: `<g data-part="bag"><path class="s n" d="M24.5 41 L8.51 40.97 L7.57 40.75 L6.71 40.3 L6.32 40 L5.68 39.27 L5.43 38.86 L5.08 37.95 L4.97 36.99 L7.09 16.72 L7.5 15.83 L8.17 15.11 L9.03 14.66 L10 14.5 L30 14.5 L30.97 14.66 L31.42 14.85 L31.83 15.11 L32.5 15.83 L32.74 16.25 L33 17.2 L34.54 32.05 L34.39 32.44 L34.18 32.66 L33.34 31.89 L32.51 31.37 L31.68 31.01 L30 30.68 L29.1 30.64 L28.26 30.74 L27.49 30.98 L25.95 31.68 L25.3 32.18 L24.25 33.41 L23.87 34.12 L23.54 34.86 L23.2 36.44 L23.11 37.25 L23.26 38.05 L23.71 39.6 L24.1 40.31 Z"/><path d="M24.5 41 L8.51 40.97 L7.57 40.75 L6.71 40.3 L6.15 39.83 L5.55 39.07 L5.32 38.64 L5.08 37.95 L4.98 37.23 L5 36.5 L7 17.2 L7.09 16.72 L7.26 16.25 L7.5 15.83 L7.98 15.27 L8.58 14.85 L9.03 14.66 L9.51 14.54 L10 14.5 L30 14.5 L30.49 14.54 L30.97 14.66 L31.63 14.97 L32.2 15.44 L32.5 15.83 L32.74 16.25 L32.97 16.96 L34.54 32.05"/><path d="M13.5 21.5 V12 A6.5 6.5 0 0 1 26.5 12 V21.5"/></g><g data-part="mark"><path class="liq" d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  glyph: `<g data-part="bag"><path class="b" d="M10 14.5 H30 A3 3 0 0 1 33 17.2 L35 36.5 A4 4 0 0 1 31 41 H9 A4 4 0 0 1 5 36.5 L7 17.2 A3 3 0 0 1 10 14.5 Z"/><path class="i" d="M13.5 14 L13.52 11.5 L13.67 10.52 L13.8 10.04 L14.17 9.12 L14.41 8.68 L14.99 7.86 L15.32 7.49 L16.06 6.83 L16.89 6.29 L17.34 6.07 L17.8 5.88 L18.76 5.62 L19.25 5.54 L20.25 5.5 L20.75 5.54 L21.72 5.73 L22.66 6.07 L23.11 6.29 L23.53 6.54 L24.32 7.15 L25.01 7.86 L25.32 8.26 L25.59 8.68 L26.03 9.57 L26.33 10.52 L26.42 11.01 L26.5 12 L26.5 14.5"/><path class="ko i" d="M13.5 21.5 L13.5 14"/><path class="ko i" d="M26.5 14.5 L26.5 21.5"/><path class="gap i" d="M29.5 37 L34.5 42 L43.5 31.5"/></g><g data-part="mark"><path class="i" d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="bag"><path d="M10 14.5 H30 A3 3 0 0 1 33 17.2 L35 36.5 A4 4 0 0 1 31 41 H9 A4 4 0 0 1 5 36.5 L7 17.2 A3 3 0 0 1 10 14.5 Z" fill="#FF8A3D" stroke="#FF8A3D"/><path d="M13.5 14 L13.52 11.5 L13.67 10.52 L13.8 10.04 L14.17 9.12 L14.41 8.68 L14.99 7.86 L15.32 7.49 L16.06 6.83 L16.89 6.29 L17.34 6.07 L17.8 5.88 L18.76 5.62 L19.25 5.54 L20.25 5.5 L20.75 5.54 L21.72 5.73 L22.66 6.07 L23.11 6.29 L23.53 6.54 L24.32 7.15 L25.01 7.86 L25.32 8.26 L25.59 8.68 L26.03 9.57 L26.33 10.52 L26.42 11.01 L26.5 12 L26.5 14.5" fill="none" stroke="#FF8A3D"/><path d="M13.5 21.5 L13.5 14" fill="none" stroke="#fff"/><path d="M26.5 14.5 L26.5 21.5" fill="none" stroke="#fff"/><path d="M29.5 37 L34.5 42 L43.5 31.5" fill="none" stroke="#fff" stroke-width="8.8"/></g><g data-part="mark"><path d="M29.5 37 L34.5 42 L43.5 31.5" fill="none" stroke="#2FC274"/></g></g></svg>`,
  parts: {bag: null, mark: null},
  motion: [{verb: "ring", part: "bag", pivot: [20, 7], amp: 3, cycles: 1, tone: "none", sfx: "touch"}, {verb: "pop", part: "mark", scale: 1.3, sfx: "success", delay: 150}],
};
