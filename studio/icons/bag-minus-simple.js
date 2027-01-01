// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "bag-minus-simple",
  label: "Bag minus simple",
  group: "Basic shopping",
  story: "Bag swings, minus slides",
  color: "#FF8A3D",
  accent: "#5B7CFF",
  body: "paper",
  size: 1.3,
  simple: "bag-minus",
  line: `<g data-part="base"><path class="s n" d="M24.5 41 L8.51 40.97 L7.57 40.75 L6.71 40.3 L6.32 40 L5.68 39.27 L5.43 38.86 L5.08 37.95 L5 37.47 L5 36.5 L7 17.2 L7.26 16.25 L7.8 15.44 L8.58 14.85 L9.03 14.66 L10 14.5 L30.49 14.54 L30.97 14.66 L31.83 15.11 L32.5 15.83 L32.91 16.72 L34.33 30.07 L32.89 30.16 L31.69 30.11 L28.49 30.18 L26.89 30.74 L26.1 31.14 L24.75 32.25 L24.21 32.92 L23.46 34.47 L23.25 35.3 L23.2 36.15 L23.27 37.85 L23.84 39.47 L24.35 40.19 Z"/><path d="M24.75 41 L8.51 40.97 L7.8 40.83 L6.91 40.43 L6.32 40 L5.68 39.27 L5.32 38.64 L5.15 38.18 L5 37.47 L4.98 36.74 L7 17.2 L7.09 16.72 L7.26 16.25 L7.5 15.83 L7.8 15.44 L8.17 15.11 L8.8 14.74 L9.51 14.54 L10 14.5 L30 14.5 L30.73 14.59 L31.42 14.85 L31.83 15.11 L32.36 15.63 L32.74 16.25 L32.97 16.96 L34.33 30.07"/><path d="M13.5 21.5 V12 A6.5 6.5 0 0 1 26.5 12 V21.5"/></g><g data-part="mark"><path class="liq" d="M29.5 36.5 H43.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M10 14.5 H30 A3 3 0 0 1 33 17.2 L35 36.5 A4 4 0 0 1 31 41 H9 A4 4 0 0 1 5 36.5 L7 17.2 A3 3 0 0 1 10 14.5 Z"/><path class="i" d="M13.5 14 L13.52 11.5 L13.67 10.52 L13.8 10.04 L14.17 9.12 L14.41 8.68 L14.99 7.86 L15.32 7.49 L16.06 6.83 L16.89 6.29 L17.34 6.07 L17.8 5.88 L18.76 5.62 L19.25 5.54 L20.25 5.5 L20.75 5.54 L21.72 5.73 L22.66 6.07 L23.11 6.29 L23.53 6.54 L24.32 7.15 L25.01 7.86 L25.32 8.26 L25.59 8.68 L26.03 9.57 L26.33 10.52 L26.42 11.01 L26.5 12 L26.5 14.5"/><path class="ko i" d="M13.5 21.5 L13.5 14"/><path class="ko i" d="M26.5 14.5 L26.5 21.5"/></g><path class="gap i" d="M29.5 36.5 H43.5"/><g data-part="mark"><path class="i" d="M29.5 36.5 H43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M10 14.5 H30 A3 3 0 0 1 33 17.2 L35 36.5 A4 4 0 0 1 31 41 H9 A4 4 0 0 1 5 36.5 L7 17.2 A3 3 0 0 1 10 14.5 Z" fill="#FF8A3D" stroke="#FF8A3D"/><path d="M13.5 14 L13.52 11.5 L13.67 10.52 L13.8 10.04 L14.17 9.12 L14.41 8.68 L14.99 7.86 L15.32 7.49 L16.06 6.83 L16.89 6.29 L17.34 6.07 L17.8 5.88 L18.76 5.62 L19.25 5.54 L20.25 5.5 L20.75 5.54 L21.72 5.73 L22.66 6.07 L23.11 6.29 L23.53 6.54 L24.32 7.15 L25.01 7.86 L25.32 8.26 L25.59 8.68 L26.03 9.57 L26.33 10.52 L26.42 11.01 L26.5 12 L26.5 14.5" fill="none" stroke="#FF8A3D"/><path d="M13.5 21.5 L13.5 14" fill="none" stroke="#fff"/><path d="M26.5 14.5 L26.5 21.5" fill="none" stroke="#fff"/></g><path d="M29.5 36.5 H43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M29.5 36.5 H43.5" fill="none" stroke="#5B7CFF"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 7], amp: 6, cycles: 1, tone: "none", sfx: "touch", part: "base"}, {verb: "slide", part: "mark", by: [-4, 0], hold: 90, sfx: "remove", delay: 150}],
};
