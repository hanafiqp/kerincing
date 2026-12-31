// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "shield-sync-simple",
  label: "Shield sync simple",
  group: "Locks & keys",
  story: "Shield takes a hit, arrows turn",
  color: "#6C8CFF",
  body: "metal",
  size: 1.5,
  simple: "shield-sync",
  line: `<g data-part="shield"><path class="s n" d="M21.79 38.13 L20 38.88 L17.34 37.71 L14.89 36.27 L12.67 34.59 L11.02 33 L9.58 31.25 L8.36 29.34 L7.55 27.71 L6.91 25.98 L6.44 24.16 L6.2 22.73 L6.05 20.25 L6.05 9.45 L20 4.32 L33.95 9.45 L33.95 20.25 L33.85 22.25 L31.81 21.52 L30.71 21.26 L29.64 21.27 L27.56 21.69 L26.63 22.17 L25.79 22.78 L25.12 23.6 L24.51 24.45 L24.04 25.38 L23.79 26.46 L23.62 27.53 L23.61 29.65 L23.49 30.55 L22.88 32.15 L22.46 33.81 L22.23 35.51 L22.22 37.22 Z"/><path d="M22.01 38.03 L20 38.88 L18.65 38.33 L17.56 37.82 L16.29 37.14 L15.28 36.53 L14.12 35.74 L13.2 35.03 L12.15 34.13 L11.33 33.33 L10.42 32.32 L9.71 31.43 L8.94 30.32 L8.36 29.34 L7.55 27.71 L6.91 25.98 L6.44 24.16 L6.17 22.49 L6.05 20.5 L6.05 9.45 L20 4.32 L33.95 9.45 L33.95 20.5 L33.85 22.25"/></g><g data-part="mark"><path d="M44.2 35 A8 8 0 0 0 30 31.8 M28.8 38 A8 8 0 0 0 43 41.2 M30 27.6 V32.2 H34.6 M43 45.4 V40.8 H38.4"/></g>`,
  glyph: `<g data-part="shield"><path class="b" d="M20 4.32 L33.95 9.45 V20.25 C33.95 29.25 28.1 35.82 20 38.88 C11.9 35.82 6.05 29.25 6.05 20.25 V9.45 Z"/></g><path class="gap b" d="M28.5 36.5 A8 8 0 1 1 44.5 36.5 A8 8 0 1 1 28.5 36.5 Z"/><path class="gap i" d="M44.2 35 A8 8 0 0 0 30 31.8"/><path class="gap i" d="M28.8 38 A8 8 0 0 0 43 41.2"/><path class="gap i" d="M30 27.6 V32.2 H34.6"/><path class="gap i" d="M43 45.4 V40.8 H38.4"/><g data-part="mark"><path class="i" d="M44.2 35 A8 8 0 0 0 30 31.8"/><path class="i" d="M28.8 38 A8 8 0 0 0 43 41.2"/><path class="i" d="M30 27.6 V32.2 H34.6"/><path class="i" d="M43 45.4 V40.8 H38.4"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="shield"><path d="M20 4.32 L33.95 9.45 V20.25 C33.95 29.25 28.1 35.82 20 38.88 C11.9 35.82 6.05 29.25 6.05 20.25 V9.45 Z" fill="#6C8CFF" stroke="#6C8CFF"/></g><path d="M28.5 36.5 A8 8 0 1 1 44.5 36.5 A8 8 0 1 1 28.5 36.5 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M44.2 35 A8 8 0 0 0 30 31.8" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M28.8 38 A8 8 0 0 0 43 41.2" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M30 27.6 V32.2 H34.6" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M43 45.4 V40.8 H38.4" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M44.2 35 A8 8 0 0 0 30 31.8" fill="none" stroke="#6C8CFF"/><path d="M28.8 38 A8 8 0 0 0 43 41.2" fill="none" stroke="#6C8CFF"/><path d="M30 27.6 V32.2 H34.6" fill="none" stroke="#6C8CFF"/><path d="M43 45.4 V40.8 H38.4" fill="none" stroke="#6C8CFF"/></g></g></svg>`,
  parts: {shield: null, mark: null},
  motion: [{verb: "press", part: "shield", depth: 2, sfx: "clink"}, {verb: "spin", part: "mark", pivot: [36.5, 36.5], turns: 1, duration: 760, sfx: "loop", delay: 150}],
};
