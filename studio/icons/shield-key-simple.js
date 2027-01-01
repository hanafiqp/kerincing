// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "shield-key-simple",
  label: "Shield key simple",
  group: "Money actions",
  story: "Shield takes a hit, key turns",
  color: "#6C8CFF",
  body: "metal",
  size: 1.5,
  simple: "shield-key",
  line: `<g data-part="shield"><path class="s n" d="M22.23 37.92 L20 38.88 L17.77 37.92 L15.68 36.78 L13.38 35.18 L11.33 33.33 L9.58 31.25 L8.36 29.34 L7.55 27.71 L6.91 25.98 L6.44 24.16 L6.2 22.73 L6.05 20.25 L6.05 9.45 L20 4.32 L33.95 9.45 L33.89 21.75 L33.73 23.21 L33.46 24.62 L33.09 25.98 L32.63 27.28 L31.64 29.34 L31.42 29.74 L31.15 29.99 L29.41 30.3 L28.56 30.63 L27.24 31.27 L25.96 32.15 L25.58 32.51 L24.43 33.7 L23.42 35.12 L22.92 36.18 L22.51 37.32 Z"/><path d="M22.23 37.92 L20 38.88 L17.77 37.92 L15.68 36.78 L14.5 36.01 L13.38 35.18 L12.32 34.29 L11.49 33.5 L10.56 32.49 L9.85 31.61 L9.06 30.51 L8.47 29.54 L7.64 27.92 L6.98 26.2 L6.49 24.39 L6.2 22.73 L6.09 21.51 L6.05 20.5 L6.05 9.45 L20 4.32 L33.95 9.45 L33.95 20.5 L33.91 21.51 L33.8 22.73 L33.46 24.62 L32.95 26.42 L32.26 28.12 L31.42 29.74"/></g><g data-part="mark"><path class="s ac" d="M36.8 40.4 A4.2 4.2 0 0 1 32.6 44.6 A4.2 4.2 0 0 1 28.4 40.4 A4.2 4.2 0 0 1 32.6 36.2 A4.2 4.2 0 0 1 36.8 40.4 Z"/><path d="M35.6 37.4 L43.8 29.2 M40 33 L43.6 36.6"/></g>`,
  glyph: `<g data-part="shield"><path class="b" d="M20 4.32 L33.95 9.45 V20.25 C33.95 29.25 28.1 35.82 20 38.88 C11.9 35.82 6.05 29.25 6.05 20.25 V9.45 Z"/></g><path class="gap b" d="M36.8 40.4 A4.2 4.2 0 0 1 32.6 44.6 A4.2 4.2 0 0 1 28.4 40.4 A4.2 4.2 0 0 1 32.6 36.2 A4.2 4.2 0 0 1 36.8 40.4 Z"/><path class="gap i" d="M35.6 37.4 L43.8 29.2"/><path class="gap i" d="M40 33 L43.6 36.6"/><g data-part="mark"><path class="i" d="M36.8 40.4 A4.2 4.2 0 0 1 32.6 44.6 A4.2 4.2 0 0 1 28.4 40.4 A4.2 4.2 0 0 1 32.6 36.2 A4.2 4.2 0 0 1 36.8 40.4 Z"/><path class="i" d="M35.6 37.4 L43.8 29.2"/><path class="i" d="M40 33 L43.6 36.6"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="shield"><path d="M20 4.32 L33.95 9.45 V20.25 C33.95 29.25 28.1 35.82 20 38.88 C11.9 35.82 6.05 29.25 6.05 20.25 V9.45 Z" fill="#6C8CFF" stroke="#6C8CFF"/></g><path d="M36.8 40.4 A4.2 4.2 0 0 1 32.6 44.6 A4.2 4.2 0 0 1 28.4 40.4 A4.2 4.2 0 0 1 32.6 36.2 A4.2 4.2 0 0 1 36.8 40.4 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M35.6 37.4 L43.8 29.2" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M40 33 L43.6 36.6" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.8 40.4 A4.2 4.2 0 0 1 32.6 44.6 A4.2 4.2 0 0 1 28.4 40.4 A4.2 4.2 0 0 1 32.6 36.2 A4.2 4.2 0 0 1 36.8 40.4 Z" fill="none" stroke="#6C8CFF"/><path d="M35.6 37.4 L43.8 29.2" fill="none" stroke="#6C8CFF"/><path d="M40 33 L43.6 36.6" fill="none" stroke="#6C8CFF"/></g></g></svg>`,
  parts: {shield: null, mark: null},
  motion: [{verb: "press", part: "shield", depth: 2, sfx: "clink"}, {part: "mark", verb: "ring", pivot: [36.5, 36.5], amp: 24, cycles: 1, tone: "none", sfx: "turn", delay: 150}],
};
