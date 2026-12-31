// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "school-plus-simple",
  label: "School plus simple",
  group: "Work & school",
  story: "Bell rings, plus spins in",
  color: "#FFB627",
  accent: "#5B7CFF",
  body: "stone",
  size: 5,
  simple: "school-plus",
  line: `<g data-part="base"><path class="s n" d="M33.03 24.04 L4.28 24.04 L4.28 37.24 L22.75 37.24 L23.2 36.5 L23.28 35.06 L23.47 34.36 L24.56 32.48 L25.61 31.46 L26.9 30.73 L27.56 30.44 L28.3 30.27 L29.75 30.11 L30.17 29.82 L30.15 29.03 L30.26 28.3 L30.43 27.57 L30.72 26.91 L31.45 25.61 L32.47 24.56 Z"/><path class="s n" d="M22.74 37.24 L11.32 37.24 L11.32 20.08 L21 12.6 L30.68 20.08 L30.68 26.45 L30.57 27.23 L30.21 28.34 L30.11 30.16 L29.47 30.11 L28.89 30.17 L27.11 30.59 L26.09 31.16 L25.11 31.87 L24.01 33.26 L23.79 33.79 L23.24 35.46 L23.2 36.63 Z"/><path d="M21 12.6 V4.24 L27.16 6.44 L21 8.64"/><path d="M11.32 37.24 L11.32 20.08 L21 12.6 L30.68 20.08 L30.68 26.79 M11.32 24.04 L4.28 24.04 L4.28 37.24 L23 37.24 M33.11 24.04 L30.68 24.04 M21 37.24 L21 30.2"/><circle class="pt" cx="21" cy="21.84" r="2.4"/></g><g data-part="mark"><path class="liq" d="M36.5 29.5 V43.5 M29.5 36.5 H43.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M11.32 24.04 H4.28 V37.24 H37.72 V24.04 H30.68"/><path class="gap b" d="M11.32 37.24 V20.08 L21 12.6 L30.68 20.08 V37.24"/><path class="b" d="M11.32 37.24 V20.08 L21 12.6 L30.68 20.08 V37.24"/><path class="i" d="M21 12.6 V4.24 L27.16 6.44 L21 8.64"/><path class="ko i" d="M21 37.24 V30.2"/><circle class="ko pt" cx="21" cy="21.84" r="2.4"/></g><path class="gap i" d="M36.5 29.5 V43.5"/><path class="gap i" d="M29.5 36.5 H43.5"/><g data-part="mark"><path class="i" d="M36.5 29.5 V43.5"/><path class="i" d="M29.5 36.5 H43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M11.32 24.04 H4.28 V37.24 H37.72 V24.04 H30.68" fill="#FFB627" stroke="#FFB627"/><path d="M11.32 37.24 V20.08 L21 12.6 L30.68 20.08 V37.24" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M11.32 37.24 V20.08 L21 12.6 L30.68 20.08 V37.24" fill="#FFB627" stroke="#FFB627"/><path d="M21 12.6 V4.24 L27.16 6.44 L21 8.64" fill="none" stroke="#FFB627"/><path d="M21 37.24 V30.2" fill="none" stroke="#fff"/><circle cx="21" cy="21.84" r="2.4" fill="#fff"/></g><path d="M36.5 29.5 V43.5" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 29.5 V43.5" fill="none" stroke="#5B7CFF"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#5B7CFF"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 1.4, sfx: "tram-bell", part: "base"}, {verb: "spin", part: "mark", pivot: [36.5, 36.5], turns: 1, duration: 520, sfx: "add", delay: 150}],
};
