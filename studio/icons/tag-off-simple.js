// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "tag-off-simple",
  label: "Tag off simple",
  group: "Basic shopping",
  story: "Tag swings, line strikes it out",
  color: "#FFB020",
  accent: "#FF5263",
  body: "paper",
  size: 0.5,
  simple: "tag-off",
  line: `<g data-part="base"><path class="s" d="M15.25 6 L23.24 6.01 L23.73 6.06 L24.44 6.23 L24.9 6.4 L25.55 6.74 L25.95 7.02 L26.5 7.5 L41 22 L41.47 22.55 L41.74 22.96 L41.96 23.39 L42.22 24.07 L42.38 24.78 L42.42 25.26 L42.38 26.22 L42.14 27.16 L41.85 27.83 L41.61 28.25 L41.17 28.82 L39.59 30.41"/><path class="s" d="M30.41 39.59 L28.82 41.17 L28.25 41.61 L27.83 41.85 L27.16 42.14 L26.22 42.38 L25.26 42.42 L24.78 42.38 L24.07 42.22 L23.39 41.96 L22.96 41.74 L22.55 41.47 L22 41 L7.5 26.5 L7.02 25.95 L6.74 25.55 L6.51 25.12 L6.23 24.44 L6.11 23.97 L6.01 23.24 L6 15.25"/></g><g data-part="mark"><path class="liq" d="M6.5 6.5 L41.5 41.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M6 10 A4 4 0 0 1 10 6 H23 A5 5 0 0 1 26.5 7.5 L41 22 A5 5 0 0 1 41 29 L29 41 A5 5 0 0 1 22 41 L7.5 26.5 A5 5 0 0 1 6 23 Z"/><circle class="ko pt" cx="16" cy="16" r="2.6"/></g><path class="gap i" d="M6.5 6.5 L41.5 41.5"/><g data-part="mark"><path class="i" d="M6.5 6.5 L41.5 41.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M6 10 A4 4 0 0 1 10 6 H23 A5 5 0 0 1 26.5 7.5 L41 22 A5 5 0 0 1 41 29 L29 41 A5 5 0 0 1 22 41 L7.5 26.5 A5 5 0 0 1 6 23 Z" fill="#FFB020" stroke="#FFB020"/><circle cx="16" cy="16" r="2.6" fill="#fff"/></g><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 4.5], amp: 11, cycles: 1, tone: "none", sfx: "touch", part: "base"}, {verb: "pop", part: "mark", scale: 1.1, origin: "0% 0%", sfx: "off", delay: 150}],
};
