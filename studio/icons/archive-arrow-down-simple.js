// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "archive-arrow-down-simple",
  label: "Archive arrow down simple",
  group: "Basic documents",
  story: "Lid lifts, arrow darts",
  color: "#B07A4F",
  accent: "#5B7CFF",
  body: "paper",
  size: 1.4,
  simple: "archive-arrow-down",
  line: `<path class="s n" d="M34.64 22.59 L34.64 15.68 L7.36 15.68 L7.39 32.45 L7.47 32.94 L7.8 33.87 L8.32 34.7 L8.65 35.07 L9.02 35.4 L9.85 35.92 L10.78 36.25 L11.76 36.36 L23.75 36.36 L24.41 35.66 L24.96 34.33 L26.31 32.67 L27.51 31.87 L28.83 31.35 L30.15 31.06 L30.22 28.08 L30.37 27.24 L30.64 26.47 L31.48 25.13 L31.99 24.49 L32.58 23.96 L33.95 23.2 Z"/><g data-part="lid"><path class="s" d="M6.92 6.44 H35.08 A2.64 2.64 0 0 1 37.72 9.08 V13.04 A2.64 2.64 0 0 1 35.08 15.68 H6.92 A2.64 2.64 0 0 1 4.28 13.04 V9.08 A2.64 2.64 0 0 1 6.92 6.44 Z"/></g><path d="M7.36 15.68 L7.37 32.21 L7.47 32.94 L7.61 33.41 L7.91 34.09 L8.32 34.7 L8.83 35.24 L9.63 35.81 L10.54 36.19 L11.27 36.33 L24 36.36 M34.64 22.83 L34.64 15.68 M16.6 23.6 L25.4 23.6"/><g data-part="mark"><path class="liq" d="M36.5 29 V43 M30.5 37.5 L36.5 43.5 L42.5 37.5"/></g>`,
  glyph: `<path class="b" d="M7.36 15.68 V31.96 A4.4 4.4 0 0 0 11.76 36.36 H30.24 A4.4 4.4 0 0 0 34.64 31.96 V15.68"/><g data-part="lid"><path class="gap b" d="M6.92 6.44 H35.08 A2.64 2.64 0 0 1 37.72 9.08 V13.04 A2.64 2.64 0 0 1 35.08 15.68 H6.92 A2.64 2.64 0 0 1 4.28 13.04 V9.08 A2.64 2.64 0 0 1 6.92 6.44 Z"/><path class="b" d="M6.92 6.44 H35.08 A2.64 2.64 0 0 1 37.72 9.08 V13.04 A2.64 2.64 0 0 1 35.08 15.68 H6.92 A2.64 2.64 0 0 1 4.28 13.04 V9.08 A2.64 2.64 0 0 1 6.92 6.44 Z"/></g><path class="gap i" d="M36.5 29 V43"/><path class="gap i" d="M30.5 37.5 L36.5 43.5 L42.5 37.5"/><g data-part="mark"><path class="i" d="M36.5 29 V43"/><path class="i" d="M30.5 37.5 L36.5 43.5 L42.5 37.5"/></g><path class="ko i" d="M16.6 23.6 H25.4"/>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M7.36 15.68 V31.96 A4.4 4.4 0 0 0 11.76 36.36 H30.24 A4.4 4.4 0 0 0 34.64 31.96 V15.68" fill="#B07A4F" stroke="#B07A4F"/><g data-part="lid"><path d="M6.92 6.44 H35.08 A2.64 2.64 0 0 1 37.72 9.08 V13.04 A2.64 2.64 0 0 1 35.08 15.68 H6.92 A2.64 2.64 0 0 1 4.28 13.04 V9.08 A2.64 2.64 0 0 1 6.92 6.44 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M6.92 6.44 H35.08 A2.64 2.64 0 0 1 37.72 9.08 V13.04 A2.64 2.64 0 0 1 35.08 15.68 H6.92 A2.64 2.64 0 0 1 4.28 13.04 V9.08 A2.64 2.64 0 0 1 6.92 6.44 Z" fill="#B07A4F" stroke="#B07A4F"/></g><path d="M36.5 29 V43" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M30.5 37.5 L36.5 43.5 L42.5 37.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 29 V43" fill="none" stroke="#5B7CFF"/><path d="M30.5 37.5 L36.5 43.5 L42.5 37.5" fill="none" stroke="#5B7CFF"/></g><path d="M16.6 23.6 H25.4" fill="none" stroke="#fff"/></g></svg>`,
  parts: {lid: null, mark: null},
  motion: [{verb: "slide", by: [0, -3], hold: 50, material: "drawer", part: "lid", sfx: "touch"}, {part: "mark", verb: "slide", by: [0, 3.4], hold: 70, sfx: "fall", delay: 150}],
};
