// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "airplane-simple",
  label: "Airplane simple",
  group: "Transport",
  story: "Slides out and back",
  color: "#5B8CFF",
  body: "metal",
  size: 4.5,
  simple: "airplane",
  line: `<g data-part="plane"><path class="s" d="M39.21 8.79 C41.01 10.6 40.31 13.64 38.03 15.93 L32.48 21.48 L36.78 38.25 L33.32 41.71 L25.55 28.41 L19.66 34.3 L20.29 40.19 L17.52 42.96 L13.01 34.99 L5.04 30.48 L7.81 27.71 L13.7 28.34 L19.59 22.45 L6.29 14.68 L9.75 11.22 L26.52 15.52 L32.07 9.97 C34.36 7.69 37.4 6.99 39.21 8.79 Z"/></g>`,
  glyph: `<g data-part="plane"><path class="b" d="M39.21 8.79 C41.01 10.6 40.31 13.64 38.03 15.93 L32.48 21.48 L36.78 38.25 L33.32 41.71 L25.55 28.41 L19.66 34.3 L20.29 40.19 L17.52 42.96 L13.01 34.99 L5.04 30.48 L7.81 27.71 L13.7 28.34 L19.59 22.45 L6.29 14.68 L9.75 11.22 L26.52 15.52 L32.07 9.97 C34.36 7.69 37.4 6.99 39.21 8.79 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="plane"><path d="M39.21 8.79 C41.01 10.6 40.31 13.64 38.03 15.93 L32.48 21.48 L36.78 38.25 L33.32 41.71 L25.55 28.41 L19.66 34.3 L20.29 40.19 L17.52 42.96 L13.01 34.99 L5.04 30.48 L7.81 27.71 L13.7 28.34 L19.59 22.45 L6.29 14.68 L9.75 11.22 L26.52 15.52 L32.07 9.97 C34.36 7.69 37.4 6.99 39.21 8.79 Z" fill="#5B8CFF" stroke="#5B8CFF"/></g></g></svg>`,
  parts: {plane: null},
  motion: [{verb: "slide", part: "plane", by: [2.5, -2.5], hold: 420, material: "none", sfx: "jet"}],
};
