// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "shield-mail-simple",
  label: "Shield mail simple",
  group: "Locks & keys",
  story: "Shield takes a hit, letter hops",
  color: "#6C8CFF",
  body: "metal",
  size: 1.5,
  simple: "shield-mail",
  line: `<g data-part="shield"><path class="s n" d="M21.35 38.33 L20 38.88 L18.21 38.13 L16.92 37.49 L14.5 36.01 L12.32 34.29 L10.71 32.66 L9.31 30.88 L8.14 28.94 L7.37 27.28 L6.77 25.53 L6.35 23.69 L6.15 22.25 L6.05 20.25 L6.05 9.45 L20 4.32 L33.95 9.45 L33.94 20.76 L33.73 23.21 L33.01 23.66 L29.42 23.69 L27.59 24.12 L25.89 24.96 L25.07 25.46 L24.35 26.08 L23.74 26.82 L22.66 28.38 L21.95 30.15 L21.65 32.02 L21.7 36.55 L21.61 37.42 Z"/><path d="M21.57 38.23 L20 38.88 L18.43 38.23 L17.13 37.6 L15.88 36.9 L14.69 36.14 L13.56 35.32 L12.67 34.59 L11.82 33.82 L11.02 33 L10.13 31.97 L9.44 31.07 L8.82 30.12 L8.25 29.14 L7.46 27.5 L6.91 25.98 L6.44 24.16 L6.17 22.49 L6.05 20.5 L6.05 9.45 L20 4.32 L33.95 9.45 L33.95 20.5 L33.87 22 L33.69 23.45"/></g><g data-part="mark"><path class="s ac" d="M30.5 30 H42.5 A2.5 2.5 0 0 1 45 32.5 V41.1 A2.5 2.5 0 0 1 42.5 43.6 H30.5 A2.5 2.5 0 0 1 28 41.1 V32.5 A2.5 2.5 0 0 1 30.5 30 Z"/><path d="M29.2 32.4 L36.5 38 L43.8 32.4"/></g>`,
  glyph: `<g data-part="shield"><path class="b" d="M20 4.32 L33.95 9.45 V20.25 C33.95 29.25 28.1 35.82 20 38.88 C11.9 35.82 6.05 29.25 6.05 20.25 V9.45 Z"/></g><path class="gap b" d="M30.5 30 H42.5 A2.5 2.5 0 0 1 45 32.5 V41.1 A2.5 2.5 0 0 1 42.5 43.6 H30.5 A2.5 2.5 0 0 1 28 41.1 V32.5 A2.5 2.5 0 0 1 30.5 30 Z"/><path class="gap i" d="M29.2 32.4 L36.5 38 L43.8 32.4"/><g data-part="mark"><path class="i" d="M30.5 30 H42.5 A2.5 2.5 0 0 1 45 32.5 V41.1 A2.5 2.5 0 0 1 42.5 43.6 H30.5 A2.5 2.5 0 0 1 28 41.1 V32.5 A2.5 2.5 0 0 1 30.5 30 Z"/><path class="i" d="M29.2 32.4 L36.5 38 L43.8 32.4"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="shield"><path d="M20 4.32 L33.95 9.45 V20.25 C33.95 29.25 28.1 35.82 20 38.88 C11.9 35.82 6.05 29.25 6.05 20.25 V9.45 Z" fill="#6C8CFF" stroke="#6C8CFF"/></g><path d="M30.5 30 H42.5 A2.5 2.5 0 0 1 45 32.5 V41.1 A2.5 2.5 0 0 1 42.5 43.6 H30.5 A2.5 2.5 0 0 1 28 41.1 V32.5 A2.5 2.5 0 0 1 30.5 30 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M29.2 32.4 L36.5 38 L43.8 32.4" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M30.5 30 H42.5 A2.5 2.5 0 0 1 45 32.5 V41.1 A2.5 2.5 0 0 1 42.5 43.6 H30.5 A2.5 2.5 0 0 1 28 41.1 V32.5 A2.5 2.5 0 0 1 30.5 30 Z" fill="none" stroke="#6C8CFF"/><path d="M29.2 32.4 L36.5 38 L43.8 32.4" fill="none" stroke="#6C8CFF"/></g></g></svg>`,
  parts: {shield: null, mark: null},
  motion: [{verb: "press", part: "shield", depth: 2, sfx: "clink"}, {part: "mark", verb: "slide", by: [0, -4], hold: 70, sfx: "rustle", delay: 150}],
};
