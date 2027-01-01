// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "shield-search-simple",
  label: "Shield search simple",
  group: "Access",
  story: "Shield takes a hit, lens looks round",
  color: "#6C8CFF",
  body: "metal",
  size: 1.5,
  simple: "shield-search",
  line: `<g data-part="shield"><path class="s n" d="M22.66 37.71 L20 38.88 L18.21 38.13 L16.5 37.26 L14.12 35.74 L11.98 33.97 L10.13 31.97 L8.58 29.74 L7.74 28.12 L7.05 26.42 L6.54 24.62 L6.2 22.73 L6.05 20.25 L6.05 9.45 L20 4.32 L33.95 9.45 L33.95 20.25 L33.85 22.25 L33.07 22.66 L31.38 22.95 L30.55 23.17 L28.97 23.86 L27.53 24.83 L26.15 25.89 L24.53 27.93 L24.05 28.66 L23.32 30.22 L22.64 32.7 L22.56 33.55 L22.53 35.23 L22.82 36.87 Z"/><path d="M22.87 37.6 L21.57 38.23 L20 38.88 L18.21 38.13 L16.71 37.37 L15.28 36.53 L14.12 35.74 L13.02 34.89 L11.98 33.97 L11.02 33 L10.13 31.97 L9.31 30.88 L8.58 29.74 L7.74 28.12 L7.05 26.42 L6.54 24.62 L6.2 22.73 L6.09 21.51 L6.05 20.5 L6.05 9.45 L20 4.32 L33.95 9.45 L33.95 20.5 L33.83 22.49"/></g><g data-part="mark"><path class="s ac" d="M40.1 34.5 A5.6 5.6 0 0 1 34.5 40.1 A5.6 5.6 0 0 1 28.9 34.5 A5.6 5.6 0 0 1 34.5 28.9 A5.6 5.6 0 0 1 40.1 34.5 Z"/><path d="M38.8 38.8 L43.5 43.5"/></g>`,
  glyph: `<g data-part="shield"><path class="b" d="M20 4.32 L33.95 9.45 V20.25 C33.95 29.25 28.1 35.82 20 38.88 C11.9 35.82 6.05 29.25 6.05 20.25 V9.45 Z"/></g><path class="gap b" d="M40.1 34.5 A5.6 5.6 0 0 1 34.5 40.1 A5.6 5.6 0 0 1 28.9 34.5 A5.6 5.6 0 0 1 34.5 28.9 A5.6 5.6 0 0 1 40.1 34.5 Z"/><path class="gap i" d="M38.8 38.8 L43.5 43.5"/><g data-part="mark"><path class="i" d="M40.1 34.5 A5.6 5.6 0 0 1 34.5 40.1 A5.6 5.6 0 0 1 28.9 34.5 A5.6 5.6 0 0 1 34.5 28.9 A5.6 5.6 0 0 1 40.1 34.5 Z"/><path class="i" d="M38.8 38.8 L43.5 43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="shield"><path d="M20 4.32 L33.95 9.45 V20.25 C33.95 29.25 28.1 35.82 20 38.88 C11.9 35.82 6.05 29.25 6.05 20.25 V9.45 Z" fill="#6C8CFF" stroke="#6C8CFF"/></g><path d="M40.1 34.5 A5.6 5.6 0 0 1 34.5 40.1 A5.6 5.6 0 0 1 28.9 34.5 A5.6 5.6 0 0 1 34.5 28.9 A5.6 5.6 0 0 1 40.1 34.5 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M38.8 38.8 L43.5 43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M40.1 34.5 A5.6 5.6 0 0 1 34.5 40.1 A5.6 5.6 0 0 1 28.9 34.5 A5.6 5.6 0 0 1 34.5 28.9 A5.6 5.6 0 0 1 40.1 34.5 Z" fill="none" stroke="#6C8CFF"/><path d="M38.8 38.8 L43.5 43.5" fill="none" stroke="#6C8CFF"/></g></g></svg>`,
  parts: {shield: null, mark: null},
  motion: [{verb: "press", part: "shield", depth: 2, sfx: "clink"}, {verb: "slide", part: "mark", by: [-4, -3], hold: 160, sfx: "look", delay: 150}],
};
