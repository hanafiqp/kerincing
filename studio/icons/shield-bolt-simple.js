// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "shield-bolt-simple",
  label: "Shield bolt simple",
  group: "Money actions",
  story: "Shield takes a hit, bolt zaps",
  color: "#6C8CFF",
  body: "metal",
  size: 1.5,
  simple: "shield-bolt",
  line: `<g data-part="shield"><path class="s n" d="M25.11 36.27 L22.66 37.71 L20 38.88 L18.21 38.13 L16.5 37.26 L14.89 36.27 L13.74 35.46 L12.32 34.29 L11.33 33.33 L10.13 31.97 L9.31 30.88 L8.14 28.94 L7.37 27.28 L6.65 25.08 L6.27 23.21 L6.06 20.76 L6.05 9.45 L20 4.32 L33.95 9.45 L33.94 20.76 L33.85 22.25 L33.56 24.16 L33.11 24.99 L29.9 28.82 L28.28 30.91 L26.81 32.55 L26.15 33.5 L25.69 34.57 L25.34 35.69 Z"/><path d="M25.11 36.27 L23.91 37.02 L22.66 37.71 L21.35 38.33 L20 38.88 L18.21 38.13 L16.71 37.37 L15.28 36.53 L13.93 35.6 L12.67 34.59 L11.49 33.5 L10.42 32.32 L9.44 31.07 L8.82 30.12 L8.25 29.14 L7.37 27.28 L6.71 25.3 L6.44 24.16 L6.27 23.21 L6.11 21.75 L6.05 20.5 L6.05 9.45 L20 4.32 L33.95 9.45 L33.94 20.76 L33.83 22.49 L33.56 24.16"/></g><g data-part="mark"><path d="M38.8 28 L31.6 36.8 H41.4 L34.2 45.2"/></g>`,
  glyph: `<g data-part="shield"><path class="b" d="M20 4.32 L33.95 9.45 V20.25 C33.95 29.25 28.1 35.82 20 38.88 C11.9 35.82 6.05 29.25 6.05 20.25 V9.45 Z"/></g><path class="gap i" d="M38.8 28 L31.6 36.8 H41.4 L34.2 45.2"/><g data-part="mark"><path class="i" d="M38.8 28 L31.6 36.8 H41.4 L34.2 45.2"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="shield"><path d="M20 4.32 L33.95 9.45 V20.25 C33.95 29.25 28.1 35.82 20 38.88 C11.9 35.82 6.05 29.25 6.05 20.25 V9.45 Z" fill="#6C8CFF" stroke="#6C8CFF"/></g><path d="M38.8 28 L31.6 36.8 H41.4 L34.2 45.2" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M38.8 28 L31.6 36.8 H41.4 L34.2 45.2" fill="none" stroke="#6C8CFF"/></g></g></svg>`,
  parts: {shield: null, mark: null},
  motion: [{verb: "press", part: "shield", depth: 2, sfx: "clink"}, {verb: "pop", part: "mark", scale: 1.25, sfx: "zap", delay: 150}],
};
