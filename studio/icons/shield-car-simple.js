// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "shield-car-simple",
  label: "Shield car simple",
  group: "Locks & keys",
  story: "Shield takes a hit, car drives off",
  color: "#6C8CFF",
  body: "metal",
  size: 1.5,
  simple: "shield-car",
  line: `<g data-part="shield"><path class="s n" d="M21.79 38.13 L20 38.88 L17.34 37.71 L14.89 36.27 L12.67 34.59 L11.02 33 L9.58 31.25 L8.36 29.34 L7.55 27.71 L6.91 25.98 L6.44 24.16 L6.2 22.73 L6.05 20.25 L6.05 9.45 L20 4.32 L33.95 9.45 L33.95 20.25 L33.8 22.73 L33.04 23.22 L32.18 23.25 L31.34 23.44 L29.78 24.12 L28.43 25.15 L27.86 25.8 L27.41 26.55 L27.09 27.38 L26.34 29.75 L24.66 31.36 L23.26 33.32 L22.6 34.83 L22.39 35.63 L22.3 37.27 Z"/><path d="M22.01 38.03 L20 38.88 L18.65 38.33 L17.56 37.82 L16.29 37.14 L15.28 36.53 L14.12 35.74 L13.2 35.03 L12.15 34.13 L11.33 33.33 L10.42 32.32 L9.71 31.43 L8.94 30.32 L8.36 29.34 L7.55 27.71 L6.91 25.98 L6.44 24.16 L6.17 22.49 L6.05 20.5 L6.05 9.45 L20 4.32 L33.95 9.45 L33.95 20.5 L33.89 21.75 L33.77 22.97"/></g><g data-part="mark"><path class="s ac" d="M31 35 H42 A2.4 2.4 0 0 1 44.4 37.4 V41.8 H28.6 V37.4 A2.4 2.4 0 0 1 31 35 Z"/><path d="M31.4 35 L33 29.6 H40 L41.6 35 M31.2 41.8 V44.8 M41.8 41.8 V44.8"/></g>`,
  glyph: `<g data-part="shield"><path class="b" d="M20 4.32 L33.95 9.45 V20.25 C33.95 29.25 28.1 35.82 20 38.88 C11.9 35.82 6.05 29.25 6.05 20.25 V9.45 Z"/></g><path class="gap i" d="M31.4 35 L33 29.6 H40 L41.6 35"/><path class="gap b" d="M31 35 H42 A2.4 2.4 0 0 1 44.4 37.4 V41.8 H28.6 V37.4 A2.4 2.4 0 0 1 31 35 Z"/><path class="gap i" d="M31.2 41.8 V44.8"/><path class="gap i" d="M41.8 41.8 V44.8"/><g data-part="mark"><path class="i" d="M31.4 35 L33 29.6 H40 L41.6 35"/><path class="i" d="M31 35 H42 A2.4 2.4 0 0 1 44.4 37.4 V41.8 H28.6 V37.4 A2.4 2.4 0 0 1 31 35 Z"/><path class="i" d="M31.2 41.8 V44.8"/><path class="i" d="M41.8 41.8 V44.8"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="shield"><path d="M20 4.32 L33.95 9.45 V20.25 C33.95 29.25 28.1 35.82 20 38.88 C11.9 35.82 6.05 29.25 6.05 20.25 V9.45 Z" fill="#6C8CFF" stroke="#6C8CFF"/></g><path d="M31.4 35 L33 29.6 H40 L41.6 35" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M31 35 H42 A2.4 2.4 0 0 1 44.4 37.4 V41.8 H28.6 V37.4 A2.4 2.4 0 0 1 31 35 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M31.2 41.8 V44.8" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M41.8 41.8 V44.8" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M31.4 35 L33 29.6 H40 L41.6 35" fill="none" stroke="#6C8CFF"/><path d="M31 35 H42 A2.4 2.4 0 0 1 44.4 37.4 V41.8 H28.6 V37.4 A2.4 2.4 0 0 1 31 35 Z" fill="none" stroke="#6C8CFF"/><path d="M31.2 41.8 V44.8" fill="none" stroke="#6C8CFF"/><path d="M41.8 41.8 V44.8" fill="none" stroke="#6C8CFF"/></g></g></svg>`,
  parts: {shield: null, mark: null},
  motion: [{verb: "press", part: "shield", depth: 2, sfx: "clink"}, {part: "mark", verb: "slide", by: [4, 0], hold: 70, sfx: "engine", delay: 150}],
};
