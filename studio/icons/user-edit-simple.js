// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "user-edit-simple",
  label: "User edit simple",
  group: "Users",
  story: "Head turns, pencil scribbles",
  color: "#12B5CB",
  accent: "#FF8F4A",
  body: "creature",
  size: 0.8,
  simple: "user-edit",
  line: `<g data-part="body"><path class="s n" d="M22 42 L4.5 42 L4.61 40.14 L4.93 38.4 L5.46 36.78 L6.39 34.95 L7.09 33.95 L7.89 33.03 L8.78 32.19 L10.11 31.2 L11.21 30.56 L12.81 29.83 L14.1 29.38 L15.47 29.02 L16.9 28.76 L18.4 28.58 L19.97 28.51 L22.08 28.55 L23.61 28.69 L25.06 28.93 L26.45 29.25 L28.19 29.83 L29 30.17 L28.5 30.83 L24.63 34.68 L23.6 36.19 L23.13 37.33 L22.59 41.09 Z"/><path d="M4.5 42 L4.61 40.12 L4.94 38.36 L5.48 36.74 L5.82 35.98 L6.32 35.07 L7.26 33.73 L7.81 33.12 L8.54 32.4 L9.18 31.87 L10.04 31.25 L10.76 30.8 L11.73 30.3 L12.75 29.85 L13.61 29.54 L15.66 28.98 L17.87 28.63 L20.23 28.5 L22.62 28.59 L24.86 28.89 L26.95 29.4 L27.83 29.69 L28.87 30.11"/></g><g data-part="head"><path class="s" d="M28.5 13.5 A8 8 0 0 1 20.5 21.5 A8 8 0 0 1 12.5 13.5 A8 8 0 0 1 20.5 5.5 A8 8 0 0 1 28.5 13.5 Z"/></g><g data-part="mark"><path class="s ac" d="M39.5 28.8 L43.8 33.1 L33.6 43.3 L28.6 44 L29.3 39 Z"/></g>`,
  glyph: `<g data-part="body"><path class="b" d="M4.5 42 C4.5 33.5 11 28.5 20.5 28.5 S36.5 33.5 36.5 42 Z"/></g><g data-part="head"><path class="b" d="M28.5 13.5 A8 8 0 0 1 20.5 21.5 A8 8 0 0 1 12.5 13.5 A8 8 0 0 1 20.5 5.5 A8 8 0 0 1 28.5 13.5 Z"/></g><path class="gap b" d="M39.5 28.8 L43.8 33.1 L33.6 43.3 L28.6 44 L29.3 39 Z"/><g data-part="mark"><path class="i" d="M39.5 28.8 L43.8 33.1 L33.6 43.3 L28.6 44 L29.3 39 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="body"><path d="M4.5 42 C4.5 33.5 11 28.5 20.5 28.5 S36.5 33.5 36.5 42 Z" fill="#12B5CB" stroke="#12B5CB"/></g><g data-part="head"><path d="M28.5 13.5 A8 8 0 0 1 20.5 21.5 A8 8 0 0 1 12.5 13.5 A8 8 0 0 1 20.5 5.5 A8 8 0 0 1 28.5 13.5 Z" fill="#12B5CB" stroke="#12B5CB"/></g><path d="M39.5 28.8 L43.8 33.1 L33.6 43.3 L28.6 44 L29.3 39 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M39.5 28.8 L43.8 33.1 L33.6 43.3 L28.6 44 L29.3 39 Z" fill="none" stroke="#FF8F4A"/></g></g></svg>`,
  parts: {body: null, head: null, mark: null},
  motion: [{verb: "ring", part: "head", pivot: [20.5, 23], amp: 9, cycles: 1, tone: "none", sfx: "rustle"}, {part: "mark", delay: 150, verb: "ring", pivot: [41.6, 31], style: "rattle", amp: 10, cycles: 4, tone: "none", sfx: "write"}],
};
