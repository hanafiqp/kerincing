// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "shield-plus-simple",
  label: "Shield plus simple",
  group: "Access",
  story: "Shield takes a hit, plus spins in",
  color: "#6C8CFF",
  body: "metal",
  size: 1.5,
  simple: "shield-plus",
  line: `<g data-part="shield"><path class="s n" d="M23.08 37.49 L21.79 38.13 L20 38.88 L17.34 37.71 L15.68 36.78 L14.5 36.01 L12.32 34.29 L10.42 32.32 L8.82 30.12 L7.74 28.12 L7.05 26.42 L6.54 24.62 L6.2 22.73 L6.05 20.25 L6.05 9.45 L20 4.32 L33.95 9.45 L33.94 20.76 L33.85 22.25 L33.65 23.69 L31.86 25.21 L31.36 25.77 L30.95 26.43 L30.6 27.1 L30.19 28.61 L30.11 30.16 L28.49 30.18 L27.73 30.36 L26.3 30.97 L25.09 31.91 L24.56 32.47 L23.46 34.47 L23.26 35.2 L23.2 36.72 Z"/><path d="M23.08 37.49 L21.57 38.23 L20 38.88 L18.43 38.23 L17.13 37.6 L15.68 36.78 L14.5 36.01 L13.38 35.18 L12.32 34.29 L11.18 33.17 L10.27 32.15 L9.44 31.07 L8.7 29.93 L7.74 28.12 L7.05 26.42 L6.54 24.62 L6.2 22.73 L6.09 21.51 L6.05 20.5 L6.05 9.45 L20 4.32 L33.95 9.45 L33.94 20.76 L33.85 22.25 L33.65 23.69"/></g><g data-part="mark"><path d="M36.5 29.5 V43.5 M29.5 36.5 H43.5"/></g>`,
  glyph: `<g data-part="shield"><path class="b" d="M20 4.32 L33.95 9.45 V20.25 C33.95 29.25 28.1 35.82 20 38.88 C11.9 35.82 6.05 29.25 6.05 20.25 V9.45 Z"/></g><path class="gap i" d="M36.5 29.5 V43.5"/><path class="gap i" d="M29.5 36.5 H43.5"/><g data-part="mark"><path class="i" d="M36.5 29.5 V43.5"/><path class="i" d="M29.5 36.5 H43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="shield"><path d="M20 4.32 L33.95 9.45 V20.25 C33.95 29.25 28.1 35.82 20 38.88 C11.9 35.82 6.05 29.25 6.05 20.25 V9.45 Z" fill="#6C8CFF" stroke="#6C8CFF"/></g><path d="M36.5 29.5 V43.5" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 29.5 V43.5" fill="none" stroke="#6C8CFF"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#6C8CFF"/></g></g></svg>`,
  parts: {shield: null, mark: null},
  motion: [{verb: "press", part: "shield", depth: 2, sfx: "clink"}, {verb: "spin", part: "mark", pivot: [36.5, 36.5], turns: 1, duration: 520, sfx: "add", delay: 150}],
};
