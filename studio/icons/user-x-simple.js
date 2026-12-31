// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "user-x-simple",
  label: "User x simple",
  group: "Users",
  story: "Head turns, x shakes no",
  color: "#12B5CB",
  accent: "#FF5263",
  body: "creature",
  size: 0.8,
  simple: "user-x",
  line: `<g data-part="body"><path class="s n" d="M25 42 L4.5 42 L4.56 40.59 L4.83 38.82 L5.17 37.57 L5.62 36.4 L6.18 35.3 L7.09 33.95 L7.89 33.03 L8.78 32.19 L9.76 31.44 L11.21 30.56 L12.81 29.83 L14.1 29.38 L15.47 29.02 L16.9 28.76 L19.97 28.51 L21.56 28.52 L23.61 28.69 L25.53 29.02 L25.22 30.74 L25.14 31.86 L25.49 33.57 L25.66 34.1 L26.27 35.14 L26.61 35.61 L27.45 36.47 L27.65 36.85 L26.79 37.68 L25.81 39.15 L25.37 40.24 L25.14 41.38 Z"/><path d="M4.5 42 L4.59 40.35 L4.89 38.58 L5.32 37.13 L6.01 35.61 L6.77 34.38 L7.81 33.12 L9.02 32 L10.4 31.02 L11.93 30.2 L13.61 29.54 L15.42 29.03 L17.37 28.69 L19.43 28.52 L21.57 28.52 L23.63 28.69 L25.58 29.03"/></g><g data-part="head"><path class="s" d="M28.5 13.5 A8 8 0 0 1 20.5 21.5 A8 8 0 0 1 12.5 13.5 A8 8 0 0 1 20.5 5.5 A8 8 0 0 1 28.5 13.5 Z"/></g><g data-part="mark"><path class="liq" d="M31.5 31.5 L42 42 M42 31.5 L31.5 42"/></g>`,
  glyph: `<g data-part="body"><path class="b" d="M4.5 42 C4.5 33.5 11 28.5 20.5 28.5 S36.5 33.5 36.5 42 Z"/></g><g data-part="head"><path class="b" d="M28.5 13.5 A8 8 0 0 1 20.5 21.5 A8 8 0 0 1 12.5 13.5 A8 8 0 0 1 20.5 5.5 A8 8 0 0 1 28.5 13.5 Z"/></g><path class="gap i" d="M31.5 31.5 L42 42"/><path class="gap i" d="M42 31.5 L31.5 42"/><g data-part="mark"><path class="i" d="M31.5 31.5 L42 42"/><path class="i" d="M42 31.5 L31.5 42"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="body"><path d="M4.5 42 C4.5 33.5 11 28.5 20.5 28.5 S36.5 33.5 36.5 42 Z" fill="#12B5CB" stroke="#12B5CB"/></g><g data-part="head"><path d="M28.5 13.5 A8 8 0 0 1 20.5 21.5 A8 8 0 0 1 12.5 13.5 A8 8 0 0 1 20.5 5.5 A8 8 0 0 1 28.5 13.5 Z" fill="#12B5CB" stroke="#12B5CB"/></g><path d="M31.5 31.5 L42 42" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M31.5 31.5 L42 42" fill="none" stroke="#FF5263"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {body: null, head: null, mark: null},
  motion: [{verb: "ring", part: "head", pivot: [20.5, 23], amp: 9, cycles: 1, tone: "none", sfx: "rustle"}, {part: "mark", delay: 150, verb: "ring", pivot: [36.8, 36.8], style: "rattle", amp: 16, cycles: 3, tone: "none", sfx: "deny"}],
};
