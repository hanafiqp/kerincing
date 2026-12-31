// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "shield-edit-simple",
  label: "Shield edit simple",
  group: "Locks & keys",
  story: "Shield takes a hit, pencil scribbles",
  color: "#6C8CFF",
  body: "metal",
  size: 1.5,
  simple: "shield-edit",
  line: `<g data-part="shield"><path class="s n" d="M22.66 37.71 L20 38.88 L18.21 38.13 L16.5 37.26 L14.12 35.74 L11.98 33.97 L10.13 31.97 L8.58 29.74 L7.74 28.12 L7.05 26.42 L6.54 24.62 L6.2 22.73 L6.05 20.25 L6.05 9.45 L20 4.32 L33.95 9.45 L33.93 21.26 L33.65 23.69 L33.09 25.98 L32.27 27.1 L31.41 27.85 L30.32 29.06 L27.65 31.62 L26.9 32.47 L24.39 34.93 L23.93 35.55 L23.31 36.93 Z"/><path d="M22.87 37.6 L21.57 38.23 L20 38.88 L18.21 38.13 L16.71 37.37 L15.28 36.53 L14.12 35.74 L13.02 34.89 L11.98 33.97 L11.02 33 L10.13 31.97 L9.31 30.88 L8.58 29.74 L7.74 28.12 L7.05 26.42 L6.54 24.62 L6.2 22.73 L6.09 21.51 L6.05 20.5 L6.05 9.45 L20 4.32 L33.95 9.45 L33.93 21.26 L33.83 22.49 L33.65 23.69 L33.41 24.85 L33.02 26.2"/></g><g data-part="mark"><path class="s ac" d="M39.5 28.8 L43.8 33.1 L33.6 43.3 L28.6 44 L29.3 39 Z"/></g>`,
  glyph: `<g data-part="shield"><path class="b" d="M20 4.32 L33.95 9.45 V20.25 C33.95 29.25 28.1 35.82 20 38.88 C11.9 35.82 6.05 29.25 6.05 20.25 V9.45 Z"/></g><path class="gap b" d="M39.5 28.8 L43.8 33.1 L33.6 43.3 L28.6 44 L29.3 39 Z"/><g data-part="mark"><path class="i" d="M39.5 28.8 L43.8 33.1 L33.6 43.3 L28.6 44 L29.3 39 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="shield"><path d="M20 4.32 L33.95 9.45 V20.25 C33.95 29.25 28.1 35.82 20 38.88 C11.9 35.82 6.05 29.25 6.05 20.25 V9.45 Z" fill="#6C8CFF" stroke="#6C8CFF"/></g><path d="M39.5 28.8 L43.8 33.1 L33.6 43.3 L28.6 44 L29.3 39 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M39.5 28.8 L43.8 33.1 L33.6 43.3 L28.6 44 L29.3 39 Z" fill="none" stroke="#6C8CFF"/></g></g></svg>`,
  parts: {shield: null, mark: null},
  motion: [{verb: "press", part: "shield", depth: 2, sfx: "clink"}, {verb: "ring", part: "mark", pivot: [34.9, 14.5], style: "rattle", amp: 10, cycles: 4, tone: "none", sfx: "write", delay: 150}],
};
