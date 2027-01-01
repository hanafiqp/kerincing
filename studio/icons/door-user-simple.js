// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "door-user-simple",
  label: "Door user simple",
  group: "Room & key actions",
  story: "Gets pressed",
  color: "#2E7DD1",
  accent: "#20C997",
  body: "wood",
  size: 3,
  simple: "door-user",
  line: `<g data-part="base"><path class="s n" d="M24.98 37.24 L9.56 37.24 L9.56 9.08 L9.68 8.17 L9.83 7.73 L10.29 6.94 L10.59 6.59 L11.32 6.03 L11.73 5.83 L12.62 5.59 L13.08 5.56 L28.92 5.56 L29.83 5.68 L30.68 6.03 L31.41 6.59 L31.97 7.32 L32.32 8.17 L32.44 9.08 L32.44 22.42 L30.41 23.59 L29.25 24.6 L28.24 25.71 L27.13 27.63 L26.41 29.63 L26.26 30.3 L26.18 31.67 L26.23 33.58 L26.71 35.36 L26.4 35.91 L25.73 36.53 Z"/><path d="M9.56 37.24 L9.57 8.84 L9.69 8.13 L9.85 7.68 L10.07 7.25 L10.51 6.68 L10.86 6.35 L11.25 6.07 L11.68 5.85 L12.13 5.69 L12.6 5.59 L13.08 5.56 L28.92 5.56 L29.4 5.59 L30.1 5.76 L30.75 6.07 L31.14 6.35 L31.65 6.86 L32.05 7.46 L32.31 8.13 L32.43 8.84 L32.44 22.29"/><circle class="pt" cx="25.4" cy="22.28" r="2.4"/><path d="M4.28 37.24 L24.99 37.24"/></g><g data-part="mark"><path class="s ac" d="M40.5 32 A4 4 0 0 1 36.5 36 A4 4 0 0 1 32.5 32 A4 4 0 0 1 36.5 28 A4 4 0 0 1 40.5 32 Z"/><path class="liq" d="M29 43.5 C29.6 40.4 32.6 39 36.5 39 S43.4 40.4 44 43.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M9.56 37.24 V9.08 A3.52 3.52 0 0 1 13.08 5.56 H28.92 A3.52 3.52 0 0 1 32.44 9.08 V37.24"/><path class="i" d="M4.28 37.24 H37.72"/><circle class="ko pt" cx="25.4" cy="22.28" r="2.4"/></g><path class="gap b" d="M40.5 32 A4 4 0 0 1 36.5 36 A4 4 0 0 1 32.5 32 A4 4 0 0 1 36.5 28 A4 4 0 0 1 40.5 32 Z"/><path class="gap i" d="M29 43.5 C29.6 40.4 32.6 39 36.5 39 S43.4 40.4 44 43.5"/><g data-part="mark"><path class="i" d="M40.5 32 A4 4 0 0 1 36.5 36 A4 4 0 0 1 32.5 32 A4 4 0 0 1 36.5 28 A4 4 0 0 1 40.5 32 Z"/><path class="i" d="M29 43.5 C29.6 40.4 32.6 39 36.5 39 S43.4 40.4 44 43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M9.56 37.24 V9.08 A3.52 3.52 0 0 1 13.08 5.56 H28.92 A3.52 3.52 0 0 1 32.44 9.08 V37.24" fill="#2E7DD1" stroke="#2E7DD1"/><path d="M4.28 37.24 H37.72" fill="none" stroke="#2E7DD1"/><circle cx="25.4" cy="22.28" r="2.4" fill="#fff"/></g><path d="M40.5 32 A4 4 0 0 1 36.5 36 A4 4 0 0 1 32.5 32 A4 4 0 0 1 36.5 28 A4 4 0 0 1 40.5 32 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M29 43.5 C29.6 40.4 32.6 39 36.5 39 S43.4 40.4 44 43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M40.5 32 A4 4 0 0 1 36.5 36 A4 4 0 0 1 32.5 32 A4 4 0 0 1 36.5 28 A4 4 0 0 1 40.5 32 Z" fill="none" stroke="#20C997"/><path d="M29 43.5 C29.6 40.4 32.6 39 36.5 39 S43.4 40.4 44 43.5" fill="none" stroke="#20C997"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 1.8, sfx: "knock", part: "base"}],
};
