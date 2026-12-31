// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "user-shield-simple",
  label: "User shield simple",
  group: "Users",
  story: "Shield steps in front of the person",
  color: "#12B5CB",
  accent: "#6C8CFF",
  body: "creature",
  size: 1.1,
  simple: "user-shield",
  line: `<g data-part="body"><path class="s n" d="M23.5 41.5 L4.5 41.5 L4.68 39.96 L4.96 38.51 L5.34 37.16 L5.82 35.89 L6.39 34.73 L7.06 33.65 L7.83 32.67 L8.98 31.51 L9.95 30.75 L11 30.08 L12.14 29.5 L13.35 29.02 L14.64 28.63 L16.01 28.33 L17.45 28.13 L19.47 28.01 L21.04 28.02 L21.19 28.69 L21.11 29.26 L21.12 32.66 L21.26 34.84 L22.03 37.99 L23.31 40.97 Z"/><path d="M4.5 41.5 L4.68 39.96 L5.01 38.28 L5.41 36.94 L6 35.49 L6.61 34.36 L7.43 33.15 L8.24 32.22 L9.3 31.24 L10.29 30.51 L11.56 29.78 L12.94 29.17 L14.42 28.69 L15.78 28.38 L17.45 28.13 L19.21 28.01 L21.04 28.02"/></g><g data-part="head"><path class="s" d="M28 12.5 A8 8 0 0 1 20 20.5 A8 8 0 0 1 12 12.5 A8 8 0 0 1 20 4.5 A8 8 0 0 1 28 12.5 Z"/></g><g data-part="mark"><path class="s ac" d="M35.5 23.5 L43.5 26.5 V32.5 C43.5 37.6 40.2 41.4 35.5 43.5 C30.8 41.4 27.5 37.6 27.5 32.5 V26.5 Z"/></g>`,
  glyph: `<g data-part="body"><path class="b" d="M4.5 41.5 C5.2 32.5 11 28 20 28 S34.8 32.5 35.5 41.5 Z"/></g><g data-part="head"><path class="b" d="M28 12.5 A8 8 0 0 1 20 20.5 A8 8 0 0 1 12 12.5 A8 8 0 0 1 20 4.5 A8 8 0 0 1 28 12.5 Z"/></g><path class="gap b" d="M35.5 23.5 L43.5 26.5 V32.5 C43.5 37.6 40.2 41.4 35.5 43.5 C30.8 41.4 27.5 37.6 27.5 32.5 V26.5 Z"/><g data-part="mark"><path class="i" d="M35.5 23.5 L43.5 26.5 V32.5 C43.5 37.6 40.2 41.4 35.5 43.5 C30.8 41.4 27.5 37.6 27.5 32.5 V26.5 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="body"><path d="M4.5 41.5 C5.2 32.5 11 28 20 28 S34.8 32.5 35.5 41.5 Z" fill="#12B5CB" stroke="#12B5CB"/></g><g data-part="head"><path d="M28 12.5 A8 8 0 0 1 20 20.5 A8 8 0 0 1 12 12.5 A8 8 0 0 1 20 4.5 A8 8 0 0 1 28 12.5 Z" fill="#12B5CB" stroke="#12B5CB"/></g><path d="M35.5 23.5 L43.5 26.5 V32.5 C43.5 37.6 40.2 41.4 35.5 43.5 C30.8 41.4 27.5 37.6 27.5 32.5 V26.5 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M35.5 23.5 L43.5 26.5 V32.5 C43.5 37.6 40.2 41.4 35.5 43.5 C30.8 41.4 27.5 37.6 27.5 32.5 V26.5 Z" fill="none" stroke="#6C8CFF"/></g></g></svg>`,
  parts: {body: null, head: null, mark: null},
  motion: [{verb: "ring", part: "head", pivot: [21, 24], amp: 10, cycles: 1, tone: "none"}, {verb: "slide", part: "mark", by: [-6, -3], hold: 220, delay: 120, sfx: "clink"}],
};
