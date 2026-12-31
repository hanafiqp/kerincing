// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "archive-star-simple",
  label: "Archive star simple",
  group: "Lists & layers",
  story: "Lid lifts, star twirls",
  color: "#B07A4F",
  accent: "#5B7CFF",
  body: "paper",
  size: 1.4,
  simple: "archive-star",
  line: `<path class="s n" d="M34.64 22.09 L34.64 15.68 L7.36 15.68 L7.39 32.45 L7.47 32.94 L7.8 33.87 L8.32 34.7 L8.65 35.07 L9.02 35.4 L9.85 35.92 L10.78 36.25 L11.76 36.36 L22.25 36.36 L22.21 33.86 L22.58 32.23 L23.33 30.73 L24.58 29.54 L25.25 29.03 L26.01 28.63 L26.85 28.35 L29.35 27.94 L29.9 27.62 L30.25 27.01 L30.54 26.23 L31.37 24.79 L32.52 23.61 L33.92 22.74 Z"/><g data-part="lid"><path class="s" d="M6.92 6.44 H35.08 A2.64 2.64 0 0 1 37.72 9.08 V13.04 A2.64 2.64 0 0 1 35.08 15.68 H6.92 A2.64 2.64 0 0 1 4.28 13.04 V9.08 A2.64 2.64 0 0 1 6.92 6.44 Z"/></g><g data-part="mark"><path class="s ac" d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z"/></g><path d="M7.36 15.68 L7.37 32.21 L7.47 32.94 L7.61 33.41 L7.8 33.87 L8.17 34.51 L8.83 35.24 L9.63 35.81 L10.54 36.19 L11.27 36.33 L22.25 36.36 M34.64 22.34 L34.64 15.68 M16.6 23.6 L25.4 23.6"/>`,
  glyph: `<path class="b" d="M7.36 15.68 V31.96 A4.4 4.4 0 0 0 11.76 36.36 H30.24 A4.4 4.4 0 0 0 34.64 31.96 V15.68"/><g data-part="lid"><path class="gap b" d="M6.92 6.44 H35.08 A2.64 2.64 0 0 1 37.72 9.08 V13.04 A2.64 2.64 0 0 1 35.08 15.68 H6.92 A2.64 2.64 0 0 1 4.28 13.04 V9.08 A2.64 2.64 0 0 1 6.92 6.44 Z"/><path class="b" d="M6.92 6.44 H35.08 A2.64 2.64 0 0 1 37.72 9.08 V13.04 A2.64 2.64 0 0 1 35.08 15.68 H6.92 A2.64 2.64 0 0 1 4.28 13.04 V9.08 A2.64 2.64 0 0 1 6.92 6.44 Z"/></g><path class="gap b" d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z"/><g data-part="mark"><path class="i" d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z"/></g><path class="ko i" d="M16.6 23.6 H25.4"/>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M7.36 15.68 V31.96 A4.4 4.4 0 0 0 11.76 36.36 H30.24 A4.4 4.4 0 0 0 34.64 31.96 V15.68" fill="#B07A4F" stroke="#B07A4F"/><g data-part="lid"><path d="M6.92 6.44 H35.08 A2.64 2.64 0 0 1 37.72 9.08 V13.04 A2.64 2.64 0 0 1 35.08 15.68 H6.92 A2.64 2.64 0 0 1 4.28 13.04 V9.08 A2.64 2.64 0 0 1 6.92 6.44 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M6.92 6.44 H35.08 A2.64 2.64 0 0 1 37.72 9.08 V13.04 A2.64 2.64 0 0 1 35.08 15.68 H6.92 A2.64 2.64 0 0 1 4.28 13.04 V9.08 A2.64 2.64 0 0 1 6.92 6.44 Z" fill="#B07A4F" stroke="#B07A4F"/></g><path d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z" fill="none" stroke="#5B7CFF"/></g><path d="M16.6 23.6 H25.4" fill="none" stroke="#fff"/></g></svg>`,
  parts: {lid: null, mark: null},
  motion: [{verb: "slide", by: [0, -3], hold: 50, material: "drawer", part: "lid"}, {verb: "spin", part: "mark", pivot: [36.5, 36.5], turns: 1, duration: 700, sfx: "sparkle", delay: 150}],
};
