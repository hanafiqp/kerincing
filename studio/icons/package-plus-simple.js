// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "package-plus-simple",
  label: "Package plus simple",
  group: "Build & deploy",
  story: "A plus twirls in, box bounces",
  color: "#F0A04B",
  accent: "#3B82F6",
  body: "paper",
  size: 0.8,
  simple: "package-plus",
  line: `<g data-part="box"><path class="s n" d="M23.3 38.81 L22 39.5 L6 31 L6 13 L22 4.5 L38 13 L38 23 L36.98 23.21 L35.01 23.28 L33.18 24.03 L32.4 24.69 L31.07 26.14 L30.63 27.08 L30.3 28.02 L30.15 29.04 L30.1 30.03 L28.18 30.27 L27.23 30.58 L26.29 31 L25.45 31.56 L24.74 32.26 L23.66 33.93 L23.4 34.87 L23.22 35.84 L23.27 37.82 Z"/><path d="M23.32 38.8 L22 39.5 L6 31 L6 13 L22 4.5 L38 13 L38 23.25"/><g data-part="lid"><path d="M6 13 L22 21.5 L38 13 M22 21.5 V39.5"/></g></g><g data-part="mark"><path class="liq" d="M36.5 29.5 V43.5 M29.5 36.5 H43.5"/></g>`,
  glyph: `<g data-part="box"><path class="b" d="M22 4.5 L38 13 V31 L22 39.5 L6 31 V13 Z"/><g data-part="lid"><path class="ko i" d="M6 13 L22 21.5 L38 13"/><path class="ko i" d="M22 21.5 V39.5"/></g></g><path class="gap i" d="M36.5 29.5 V43.5"/><path class="gap i" d="M29.5 36.5 H43.5"/><g data-part="mark"><path class="i" d="M36.5 29.5 V43.5"/><path class="i" d="M29.5 36.5 H43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="box"><path d="M22 4.5 L38 13 V31 L22 39.5 L6 31 V13 Z" fill="#F0A04B" stroke="#F0A04B"/><g data-part="lid"><path d="M6 13 L22 21.5 L38 13" fill="none" stroke="#fff"/><path d="M22 21.5 V39.5" fill="none" stroke="#fff"/></g></g><path d="M36.5 29.5 V43.5" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 29.5 V43.5" fill="none" stroke="#3B82F6"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#3B82F6"/></g></g></svg>`,
  parts: {box: null, lid: "box", mark: null},
  motion: [{verb: "spin", part: "mark", pivot: [34, 34], turns: 1, duration: 480, sfx: "add"}, {verb: "press", part: "box", depth: 2, delay: 300}],
};
