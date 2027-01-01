// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "school-user-simple",
  label: "School user simple",
  group: "Building actions",
  story: "Gets pressed",
  color: "#FFB627",
  accent: "#20C997",
  body: "stone",
  size: 6,
  simple: "school-user",
  line: `<g data-part="base"><path class="s n" d="M29.69 24.04 L4.28 24.04 L4.28 37.24 L24.74 37.24 L25.73 36.61 L26.21 36.08 L26.8 35.61 L26.46 34.66 L26.14 32.06 L26.16 30.94 L26.52 29.27 L26.86 28.12 L27.39 27.04 L28.05 26 L28.82 25.01 L29.28 24.58 Z"/><path class="s n" d="M24.72 37.24 L11.32 37.24 L11.32 20.08 L21 12.6 L30.68 20.08 L30.68 23.02 L30.27 23.77 L29.2 24.63 L28.3 25.66 L27.53 26.76 L26.98 27.96 L26.57 29.19 L26.31 30.41 L26.19 32.21 L26.36 33.92 L26.8 35.5 L25.73 36.56 Z"/><path d="M21 12.6 V4.24 L27.16 6.44 L21 8.64"/><path d="M11.32 37.24 L11.32 20.08 L21 12.6 L30.68 20.08 L30.68 23.31 M11.32 24.04 L4.28 24.04 L4.28 37.24 L24.99 37.24 M21 37.24 L21 30.2"/><circle class="pt" cx="21" cy="21.84" r="2.4"/></g><g data-part="mark"><path class="s ac" d="M40.5 32 A4 4 0 0 1 36.5 36 A4 4 0 0 1 32.5 32 A4 4 0 0 1 36.5 28 A4 4 0 0 1 40.5 32 Z"/><path class="liq" d="M29 43.5 C29.6 40.4 32.6 39 36.5 39 S43.4 40.4 44 43.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M11.32 24.04 H4.28 V37.24 H37.72 V24.04 H30.68"/><path class="gap b" d="M11.32 37.24 V20.08 L21 12.6 L30.68 20.08 V37.24"/><path class="b" d="M11.32 37.24 V20.08 L21 12.6 L30.68 20.08 V37.24"/><path class="i" d="M21 12.6 V4.24 L27.16 6.44 L21 8.64"/><path class="ko i" d="M21 37.24 V30.2"/><circle class="ko pt" cx="21" cy="21.84" r="2.4"/></g><path class="gap b" d="M40.5 32 A4 4 0 0 1 36.5 36 A4 4 0 0 1 32.5 32 A4 4 0 0 1 36.5 28 A4 4 0 0 1 40.5 32 Z"/><path class="gap i" d="M29 43.5 C29.6 40.4 32.6 39 36.5 39 S43.4 40.4 44 43.5"/><g data-part="mark"><path class="i" d="M40.5 32 A4 4 0 0 1 36.5 36 A4 4 0 0 1 32.5 32 A4 4 0 0 1 36.5 28 A4 4 0 0 1 40.5 32 Z"/><path class="i" d="M29 43.5 C29.6 40.4 32.6 39 36.5 39 S43.4 40.4 44 43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M11.32 24.04 H4.28 V37.24 H37.72 V24.04 H30.68" fill="#FFB627" stroke="#FFB627"/><path d="M11.32 37.24 V20.08 L21 12.6 L30.68 20.08 V37.24" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M11.32 37.24 V20.08 L21 12.6 L30.68 20.08 V37.24" fill="#FFB627" stroke="#FFB627"/><path d="M21 12.6 V4.24 L27.16 6.44 L21 8.64" fill="none" stroke="#FFB627"/><path d="M21 37.24 V30.2" fill="none" stroke="#fff"/><circle cx="21" cy="21.84" r="2.4" fill="#fff"/></g><path d="M40.5 32 A4 4 0 0 1 36.5 36 A4 4 0 0 1 32.5 32 A4 4 0 0 1 36.5 28 A4 4 0 0 1 40.5 32 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M29 43.5 C29.6 40.4 32.6 39 36.5 39 S43.4 40.4 44 43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M40.5 32 A4 4 0 0 1 36.5 36 A4 4 0 0 1 32.5 32 A4 4 0 0 1 36.5 28 A4 4 0 0 1 40.5 32 Z" fill="none" stroke="#20C997"/><path d="M29 43.5 C29.6 40.4 32.6 39 36.5 39 S43.4 40.4 44 43.5" fill="none" stroke="#20C997"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 1.4, sfx: "bike-bell", part: "base"}],
};
