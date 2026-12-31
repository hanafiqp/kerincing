// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "school-check-simple",
  label: "School check simple",
  group: "Work & school",
  story: "Bell rings, check lands",
  color: "#FFB627",
  accent: "#2FC274",
  body: "stone",
  size: 5,
  simple: "school-check",
  line: `<g data-part="base"><path class="s n" d="M37.72 27.95 L37.72 24.04 L4.28 24.04 L4.28 37.24 L22.75 37.24 L23.21 36.3 L23.37 35.38 L24.08 33.66 L24.61 32.9 L25.28 32.23 L26.88 31.21 L28.69 30.66 L29.66 30.6 L30.66 30.71 L31.67 31.01 L32.61 31.42 L34.24 32.52 L37.01 29.27 Z"/><path class="s n" d="M22.74 37.24 L11.32 37.24 L11.32 20.08 L21 12.6 L30.68 20.08 L30.68 30.38 L30.62 30.75 L29.11 30.62 L27.68 30.87 L26.41 31.44 L25.61 31.95 L24.6 32.93 L24.07 33.69 L23.52 34.95 L23.23 35.84 L23.2 36.76 Z"/><path d="M21 12.6 V4.24 L27.16 6.44 L21 8.64"/><path d="M11.32 37.24 L11.32 20.08 L21 12.6 L30.68 20.08 L30.68 30.53 M11.32 24.04 L4.28 24.04 L4.28 37.24 L23 37.24 M37.72 28.27 L37.72 24.04 L30.68 24.04 M21 37.24 L21 30.2"/><circle class="pt" cx="21" cy="21.84" r="2.4"/></g><g data-part="mark"><path class="liq" d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M11.32 24.04 H4.28 V37.24 H37.72 V24.04 H30.68"/><path class="gap b" d="M11.32 37.24 V20.08 L21 12.6 L30.68 20.08 V37.24"/><path class="b" d="M11.32 37.24 V20.08 L21 12.6 L30.68 20.08 V37.24"/><path class="i" d="M21 12.6 V4.24 L27.16 6.44 L21 8.64"/><path class="ko i" d="M21 37.24 V30.2"/><circle class="ko pt" cx="21" cy="21.84" r="2.4"/></g><path class="gap i" d="M29.5 37 L34.5 42 L43.5 31.5"/><g data-part="mark"><path class="i" d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M11.32 24.04 H4.28 V37.24 H37.72 V24.04 H30.68" fill="#FFB627" stroke="#FFB627"/><path d="M11.32 37.24 V20.08 L21 12.6 L30.68 20.08 V37.24" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M11.32 37.24 V20.08 L21 12.6 L30.68 20.08 V37.24" fill="#FFB627" stroke="#FFB627"/><path d="M21 12.6 V4.24 L27.16 6.44 L21 8.64" fill="none" stroke="#FFB627"/><path d="M21 37.24 V30.2" fill="none" stroke="#fff"/><circle cx="21" cy="21.84" r="2.4" fill="#fff"/></g><path d="M29.5 37 L34.5 42 L43.5 31.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M29.5 37 L34.5 42 L43.5 31.5" fill="none" stroke="#2FC274"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 1.4, sfx: "tram-bell", part: "base"}, {verb: "pop", part: "mark", scale: 1.35, sfx: "success", delay: 150}],
};
