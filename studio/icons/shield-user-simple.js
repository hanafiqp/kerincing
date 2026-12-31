// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "shield-user-simple",
  label: "Shield user simple",
  group: "Access",
  story: "Gets pressed",
  color: "#6C8CFF",
  body: "metal",
  size: 1.5,
  simple: "shield-user",
  line: `<g data-part="shield"><path class="s n" d="M26.26 35.46 L25.11 36.27 L23.5 37.26 L21.79 38.13 L20 38.88 L18.21 38.13 L16.92 37.49 L15.28 36.53 L14.12 35.74 L12.67 34.59 L11.66 33.66 L9.85 31.61 L8.58 29.74 L7.55 27.71 L6.77 25.53 L6.35 23.69 L6.15 22.25 L6.06 20.76 L6.05 9.45 L20 4.32 L33.95 9.45 L33.89 21.75 L31.81 22.77 L29.91 23.97 L28.84 25 L27.55 26.74 L26.69 28.66 L26.21 30.62 L26.22 33.17 L26.53 34.93 Z"/><path d="M26.44 35.32 L25.11 36.27 L23.5 37.26 L21.79 38.13 L20 38.88 L18.43 38.23 L16.92 37.49 L15.48 36.66 L14.31 35.88 L13.02 34.89 L11.98 33.97 L10.87 32.83 L9.99 31.79 L9.31 30.88 L8.7 29.93 L8.14 28.94 L7.64 27.92 L7.21 26.85 L6.84 25.75 L6.54 24.62 L6.35 23.69 L6.15 22.25 L6.06 20.76 L6.05 9.45 L20 4.32 L33.95 9.45 L33.95 20.25 L33.89 21.75"/></g><g data-part="mark"><path class="s ac" d="M40.5 32 A4 4 0 0 1 36.5 36 A4 4 0 0 1 32.5 32 A4 4 0 0 1 36.5 28 A4 4 0 0 1 40.5 32 Z"/><path d="M29 43.5 C29.6 40.4 32.6 39 36.5 39 S43.4 40.4 44 43.5"/></g>`,
  glyph: `<g data-part="shield"><path class="b" d="M20 4.32 L33.95 9.45 V20.25 C33.95 29.25 28.1 35.82 20 38.88 C11.9 35.82 6.05 29.25 6.05 20.25 V9.45 Z"/></g><path class="gap b" d="M40.5 32 A4 4 0 0 1 36.5 36 A4 4 0 0 1 32.5 32 A4 4 0 0 1 36.5 28 A4 4 0 0 1 40.5 32 Z"/><path class="gap i" d="M29 43.5 C29.6 40.4 32.6 39 36.5 39 S43.4 40.4 44 43.5"/><g data-part="mark"><path class="i" d="M40.5 32 A4 4 0 0 1 36.5 36 A4 4 0 0 1 32.5 32 A4 4 0 0 1 36.5 28 A4 4 0 0 1 40.5 32 Z"/><path class="i" d="M29 43.5 C29.6 40.4 32.6 39 36.5 39 S43.4 40.4 44 43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="shield"><path d="M20 4.32 L33.95 9.45 V20.25 C33.95 29.25 28.1 35.82 20 38.88 C11.9 35.82 6.05 29.25 6.05 20.25 V9.45 Z" fill="#6C8CFF" stroke="#6C8CFF"/></g><path d="M40.5 32 A4 4 0 0 1 36.5 36 A4 4 0 0 1 32.5 32 A4 4 0 0 1 36.5 28 A4 4 0 0 1 40.5 32 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M29 43.5 C29.6 40.4 32.6 39 36.5 39 S43.4 40.4 44 43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M40.5 32 A4 4 0 0 1 36.5 36 A4 4 0 0 1 32.5 32 A4 4 0 0 1 36.5 28 A4 4 0 0 1 40.5 32 Z" fill="none" stroke="#6C8CFF"/><path d="M29 43.5 C29.6 40.4 32.6 39 36.5 39 S43.4 40.4 44 43.5" fill="none" stroke="#6C8CFF"/></g></g></svg>`,
  parts: {shield: null, mark: null},
  motion: [{verb: "press", part: "shield", depth: 2, sfx: "clink"}],
};
