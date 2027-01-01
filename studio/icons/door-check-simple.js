// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "door-check-simple",
  label: "Door check simple",
  group: "Room & key actions",
  story: "Someone knocks, check lands",
  color: "#2E7DD1",
  accent: "#2FC274",
  body: "wood",
  size: 3,
  simple: "door-check",
  line: `<g data-part="base"><path class="s n" d="M22.99 37.24 L9.56 37.24 L9.56 9.08 L9.68 8.17 L9.83 7.73 L10.29 6.94 L10.59 6.59 L11.32 6.03 L12.17 5.68 L13.08 5.56 L29.38 5.59 L30.27 5.83 L31.06 6.29 L31.71 6.94 L32.17 7.73 L32.41 8.62 L32.44 9.08 L32.44 31.31 L31.37 30.88 L30.28 30.66 L29.22 30.65 L28.12 30.76 L27.17 31.12 L26.23 31.58 L25.76 31.86 L24.95 32.53 L24.27 33.33 L23.75 34.22 L23.39 35.19 L23.24 35.69 L23.2 36.72 Z"/><path d="M9.56 37.24 L9.57 8.84 L9.63 8.36 L9.76 7.9 L10.07 7.25 L10.35 6.86 L10.68 6.51 L11.05 6.2 L11.46 5.95 L12.13 5.69 L12.6 5.59 L13.08 5.56 L29.16 5.57 L29.87 5.69 L30.54 5.95 L31.14 6.35 L31.65 6.86 L32.05 7.46 L32.24 7.9 L32.37 8.36 L32.44 9.08 L32.44 31.26"/><circle class="pt" cx="25.4" cy="22.28" r="2.4"/><path d="M4.28 37.24 L23 37.24"/></g><g data-part="mark"><path class="liq" d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M9.56 37.24 V9.08 A3.52 3.52 0 0 1 13.08 5.56 H28.92 A3.52 3.52 0 0 1 32.44 9.08 V37.24"/><path class="i" d="M4.28 37.24 H37.72"/><circle class="ko pt" cx="25.4" cy="22.28" r="2.4"/></g><path class="gap i" d="M29.5 37 L34.5 42 L43.5 31.5"/><g data-part="mark"><path class="i" d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M9.56 37.24 V9.08 A3.52 3.52 0 0 1 13.08 5.56 H28.92 A3.52 3.52 0 0 1 32.44 9.08 V37.24" fill="#2E7DD1" stroke="#2E7DD1"/><path d="M4.28 37.24 H37.72" fill="none" stroke="#2E7DD1"/><circle cx="25.4" cy="22.28" r="2.4" fill="#fff"/></g><path d="M29.5 37 L34.5 42 L43.5 31.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M29.5 37 L34.5 42 L43.5 31.5" fill="none" stroke="#2FC274"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 1.8, sfx: "knock", part: "base"}, {verb: "pop", part: "mark", scale: 1.35, sfx: "success", delay: 150}],
};
