// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "shield-globe-simple",
  label: "Shield globe simple",
  group: "Locks & keys",
  story: "Shield takes a hit, globe turns",
  color: "#6C8CFF",
  body: "metal",
  size: 1.5,
  simple: "shield-globe",
  line: `<g data-part="shield"><path class="s n" d="M21.35 38.33 L20 38.88 L18.21 38.13 L16.92 37.49 L14.5 36.01 L12.32 34.29 L10.71 32.66 L9.31 30.88 L8.14 28.94 L7.37 27.28 L6.77 25.53 L6.35 23.69 L6.15 22.25 L6.05 20.25 L6.05 9.45 L20 4.32 L33.95 9.45 L33.93 21.26 L33.08 21.79 L31.32 22.32 L30.47 22.66 L29.63 23.05 L28.05 23.99 L26.59 25.11 L25.92 25.73 L24.68 27.1 L24.13 27.83 L23.17 29.4 L22.76 30.23 L22.1 31.94 L21.66 33.73 L21.52 34.64 L21.43 35.55 L21.43 37.39 Z"/><path d="M21.35 38.33 L20 38.88 L18.43 38.23 L16.92 37.49 L15.48 36.66 L14.31 35.88 L13.2 35.03 L12.32 34.29 L11.49 33.5 L10.71 32.66 L9.99 31.79 L9.31 30.88 L8.7 29.93 L8.14 28.94 L7.37 27.28 L6.84 25.75 L6.44 24.16 L6.17 22.49 L6.05 20.5 L6.05 9.45 L20 4.32 L33.95 9.45 L33.95 20.25 L33.91 21.51"/></g><g data-part="mark"><path class="s ac" d="M45.3 36.5 A8.8 8.8 0 0 1 36.5 45.3 A8.8 8.8 0 0 1 27.7 36.5 A8.8 8.8 0 0 1 36.5 27.7 A8.8 8.8 0 0 1 45.3 36.5 Z"/><path class="s ac" d="M36.5 27.7 C31.6 33.4 31.6 39.6 36.5 45.3 C41.4 39.6 41.4 33.4 36.5 27.7 Z"/></g>`,
  glyph: `<g data-part="shield"><path class="b" d="M20 4.32 L33.95 9.45 V20.25 C33.95 29.25 28.1 35.82 20 38.88 C11.9 35.82 6.05 29.25 6.05 20.25 V9.45 Z"/></g><path class="gap b" d="M45.3 36.5 A8.8 8.8 0 0 1 36.5 45.3 A8.8 8.8 0 0 1 27.7 36.5 A8.8 8.8 0 0 1 36.5 27.7 A8.8 8.8 0 0 1 45.3 36.5 Z"/><path class="gap b" d="M36.5 27.7 C31.6 33.4 31.6 39.6 36.5 45.3 C41.4 39.6 41.4 33.4 36.5 27.7 Z"/><g data-part="mark"><path class="i" d="M45.3 36.5 A8.8 8.8 0 0 1 36.5 45.3 A8.8 8.8 0 0 1 27.7 36.5 A8.8 8.8 0 0 1 36.5 27.7 A8.8 8.8 0 0 1 45.3 36.5 Z"/><path class="i" d="M36.5 27.7 C31.6 33.4 31.6 39.6 36.5 45.3 C41.4 39.6 41.4 33.4 36.5 27.7 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="shield"><path d="M20 4.32 L33.95 9.45 V20.25 C33.95 29.25 28.1 35.82 20 38.88 C11.9 35.82 6.05 29.25 6.05 20.25 V9.45 Z" fill="#6C8CFF" stroke="#6C8CFF"/></g><path d="M45.3 36.5 A8.8 8.8 0 0 1 36.5 45.3 A8.8 8.8 0 0 1 27.7 36.5 A8.8 8.8 0 0 1 36.5 27.7 A8.8 8.8 0 0 1 45.3 36.5 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M36.5 27.7 C31.6 33.4 31.6 39.6 36.5 45.3 C41.4 39.6 41.4 33.4 36.5 27.7 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M45.3 36.5 A8.8 8.8 0 0 1 36.5 45.3 A8.8 8.8 0 0 1 27.7 36.5 A8.8 8.8 0 0 1 36.5 27.7 A8.8 8.8 0 0 1 45.3 36.5 Z" fill="none" stroke="#6C8CFF"/><path d="M36.5 27.7 C31.6 33.4 31.6 39.6 36.5 45.3 C41.4 39.6 41.4 33.4 36.5 27.7 Z" fill="none" stroke="#6C8CFF"/></g></g></svg>`,
  parts: {shield: null, mark: null},
  motion: [{verb: "press", part: "shield", depth: 2, sfx: "clink"}, {part: "mark", verb: "spin", pivot: [36.5, 36.5], turns: 1, duration: 400, sfx: "turn", delay: 150}],
};
