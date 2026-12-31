// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "wrench-simple",
  label: "Wrench simple",
  group: "Tools",
  story: "Wrench cranks the nut, click click",
  color: "#3D8BFF",
  accent: "#F5C451",
  simple: "wrench",
  line: `<g data-part="wrench"><path class="s" d="M34.38 7.25 L27.24 14.39 L33.61 20.76 L40.75 13.62 C42.42 17.81 41.51 22.6 38.4 25.86 C35.29 29.13 30.55 30.28 26.3 28.79 L14.16 40.91 C12.21 42.86 9.04 42.86 7.09 40.91 C5.14 38.96 5.14 35.79 7.09 33.84 L19.18 21.75 C17.72 17.45 18.87 12.71 22.14 9.6 C25.4 6.49 30.19 5.58 34.38 7.27 Z"/></g>`,
  glyph: `<g data-part="wrench"><path class="b" d="M34.38 7.25 L27.24 14.39 L33.61 20.76 L40.75 13.62 C42.42 17.81 41.51 22.6 38.4 25.86 C35.29 29.13 30.55 30.28 26.3 28.79 L14.16 40.91 C12.21 42.86 9.04 42.86 7.09 40.91 C5.14 38.96 5.14 35.79 7.09 33.84 L19.18 21.75 C17.72 17.45 18.87 12.71 22.14 9.6 C25.4 6.49 30.19 5.58 34.38 7.27 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="wrench"><path d="M34.38 7.25 L27.24 14.39 L33.61 20.76 L40.75 13.62 C42.42 17.81 41.51 22.6 38.4 25.86 C35.29 29.13 30.55 30.28 26.3 28.79 L14.16 40.91 C12.21 42.86 9.04 42.86 7.09 40.91 C5.14 38.96 5.14 35.79 7.09 33.84 L19.18 21.75 C17.72 17.45 18.87 12.71 22.14 9.6 C25.4 6.49 30.19 5.58 34.38 7.27 Z" fill="#3D8BFF" stroke="#3D8BFF"/></g></g></svg>`,
  parts: {wrench: null},
  motion: [{verb: "ring", part: "wrench", pivot: [30, 18], style: "swing", amp: 10, cycles: 2, tone: "tick"}],
};
