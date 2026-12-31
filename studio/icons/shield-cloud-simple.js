// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "shield-cloud-simple",
  label: "Shield cloud simple",
  group: "Locks & keys",
  story: "Shield takes a hit, cloud drifts",
  color: "#6C8CFF",
  body: "metal",
  size: 1.5,
  simple: "shield-cloud",
  line: `<g data-part="shield"><path class="s n" d="M20.91 38.52 L20 38.88 L19.09 38.52 L17.34 37.71 L16.09 37.02 L13.74 35.46 L11.98 33.97 L10.42 32.32 L9.06 30.51 L8.14 28.94 L7.37 27.28 L6.77 25.53 L6.35 23.69 L6.15 22.25 L6.05 20.25 L6.05 9.45 L20 4.32 L33.95 9.45 L33.94 20.76 L33.85 22.25 L33.56 24.16 L32.92 24.59 L31.56 25.11 L30.27 25.78 L28.56 27.12 L28.02 27.61 L27.59 28.19 L27.04 28.67 L25.68 29.51 L24.49 30.6 L23.41 31.88 L22.56 33.36 L22.2 34.14 L21.61 35.81 L21.42 37.57 Z"/><path d="M21.13 38.42 L20 38.88 L18.43 38.23 L16.92 37.49 L15.48 36.66 L14.12 35.74 L13.2 35.03 L12.32 34.29 L11.49 33.5 L10.71 32.66 L9.99 31.79 L9.31 30.88 L8.7 29.93 L8.14 28.94 L7.37 27.28 L6.84 25.75 L6.44 24.16 L6.17 22.49 L6.05 20.5 L6.05 9.45 L20 4.32 L33.95 9.45 L33.94 20.76 L33.83 22.49 L33.56 24.16"/></g><g data-part="mark"><path class="s ac" d="M32.1 43 A4.7 4.7 0 0 1 31.5 33.7 A5.9 5.9 0 0 1 42.1 33.4 A4.9 4.9 0 0 1 41.1 43 Z"/></g>`,
  glyph: `<g data-part="shield"><path class="b" d="M20 4.32 L33.95 9.45 V20.25 C33.95 29.25 28.1 35.82 20 38.88 C11.9 35.82 6.05 29.25 6.05 20.25 V9.45 Z"/></g><path class="gap b" d="M32.1 43 A4.7 4.7 0 0 1 31.5 33.7 A5.9 5.9 0 0 1 42.1 33.4 A4.9 4.9 0 0 1 41.1 43 Z"/><g data-part="mark"><path class="i" d="M32.1 43 A4.7 4.7 0 0 1 31.5 33.7 A5.9 5.9 0 0 1 42.1 33.4 A4.9 4.9 0 0 1 41.1 43 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="shield"><path d="M20 4.32 L33.95 9.45 V20.25 C33.95 29.25 28.1 35.82 20 38.88 C11.9 35.82 6.05 29.25 6.05 20.25 V9.45 Z" fill="#6C8CFF" stroke="#6C8CFF"/></g><path d="M32.1 43 A4.7 4.7 0 0 1 31.5 33.7 A5.9 5.9 0 0 1 42.1 33.4 A4.9 4.9 0 0 1 41.1 43 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M32.1 43 A4.7 4.7 0 0 1 31.5 33.7 A5.9 5.9 0 0 1 42.1 33.4 A4.9 4.9 0 0 1 41.1 43 Z" fill="none" stroke="#6C8CFF"/></g></g></svg>`,
  parts: {shield: null, mark: null},
  motion: [{verb: "press", part: "shield", depth: 2, sfx: "clink"}, {part: "mark", verb: "slide", by: [4, 0], hold: 70, sfx: "wind", delay: 150}],
};
