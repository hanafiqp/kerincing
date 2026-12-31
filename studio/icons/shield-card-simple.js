// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "shield-card-simple",
  label: "Shield card simple",
  group: "Locks & keys",
  story: "Shield takes a hit, card slides",
  color: "#6C8CFF",
  body: "metal",
  size: 1.5,
  simple: "shield-card",
  line: `<g data-part="shield"><path class="s n" d="M21.35 38.33 L20 38.88 L18.21 38.13 L16.92 37.49 L14.5 36.01 L12.32 34.29 L10.71 32.66 L9.31 30.88 L8.14 28.94 L7.37 27.28 L6.77 25.53 L6.35 23.69 L6.15 22.25 L6.05 20.25 L6.05 9.45 L20 4.32 L33.95 9.45 L33.94 20.76 L33.73 23.21 L33.01 23.66 L31.28 23.6 L28.47 23.79 L26.69 24.44 L25.85 24.89 L25.03 25.4 L23.62 26.7 L23.06 27.48 L22.07 29.13 L21.55 30.99 L21.43 31.94 L21.42 37.42 Z"/><path d="M21.35 38.33 L20 38.88 L18.43 38.23 L16.92 37.49 L15.48 36.66 L14.31 35.88 L13.2 35.03 L12.32 34.29 L11.49 33.5 L10.71 32.66 L9.99 31.79 L9.31 30.88 L8.7 29.93 L8.14 28.94 L7.37 27.28 L6.84 25.75 L6.44 24.16 L6.17 22.49 L6.05 20.5 L6.05 9.45 L20 4.32 L33.95 9.45 L33.95 20.5 L33.87 22 L33.69 23.45"/></g><g data-part="mark"><path class="s ac" d="M30.3 30 H42.7 A2.5 2.5 0 0 1 45.2 32.5 V40.9 A2.5 2.5 0 0 1 42.7 43.4 H30.3 A2.5 2.5 0 0 1 27.8 40.9 V32.5 A2.5 2.5 0 0 1 30.3 30 Z"/><path d="M27.8 36 H45.2"/></g>`,
  glyph: `<g data-part="shield"><path class="b" d="M20 4.32 L33.95 9.45 V20.25 C33.95 29.25 28.1 35.82 20 38.88 C11.9 35.82 6.05 29.25 6.05 20.25 V9.45 Z"/></g><path class="gap b" d="M30.3 30 H42.7 A2.5 2.5 0 0 1 45.2 32.5 V40.9 A2.5 2.5 0 0 1 42.7 43.4 H30.3 A2.5 2.5 0 0 1 27.8 40.9 V32.5 A2.5 2.5 0 0 1 30.3 30 Z"/><path class="gap i" d="M27.8 36 H45.2"/><g data-part="mark"><path class="i" d="M30.3 30 H42.7 A2.5 2.5 0 0 1 45.2 32.5 V40.9 A2.5 2.5 0 0 1 42.7 43.4 H30.3 A2.5 2.5 0 0 1 27.8 40.9 V32.5 A2.5 2.5 0 0 1 30.3 30 Z"/><path class="i" d="M27.8 36 H45.2"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="shield"><path d="M20 4.32 L33.95 9.45 V20.25 C33.95 29.25 28.1 35.82 20 38.88 C11.9 35.82 6.05 29.25 6.05 20.25 V9.45 Z" fill="#6C8CFF" stroke="#6C8CFF"/></g><path d="M30.3 30 H42.7 A2.5 2.5 0 0 1 45.2 32.5 V40.9 A2.5 2.5 0 0 1 42.7 43.4 H30.3 A2.5 2.5 0 0 1 27.8 40.9 V32.5 A2.5 2.5 0 0 1 30.3 30 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M27.8 36 H45.2" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M30.3 30 H42.7 A2.5 2.5 0 0 1 45.2 32.5 V40.9 A2.5 2.5 0 0 1 42.7 43.4 H30.3 A2.5 2.5 0 0 1 27.8 40.9 V32.5 A2.5 2.5 0 0 1 30.3 30 Z" fill="none" stroke="#6C8CFF"/><path d="M27.8 36 H45.2" fill="none" stroke="#6C8CFF"/></g></g></svg>`,
  parts: {shield: null, mark: null},
  motion: [{verb: "press", part: "shield", depth: 2, sfx: "clink"}, {part: "mark", verb: "slide", by: [4, 0], hold: 70, sfx: "card", delay: 150}],
};
