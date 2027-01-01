// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "user-mic-simple",
  label: "User mic simple",
  group: "User roles",
  story: "Head turns, mic taps",
  color: "#12B5CB",
  accent: "#FF8F4A",
  body: "creature",
  size: 0.8,
  simple: "user-mic",
  line: `<path class="s n" d="M24.5 42 L4.5 42 L4.61 40.14 L4.93 38.4 L5.31 37.17 L5.8 36.02 L6.39 34.95 L7.34 33.64 L8.17 32.75 L9.1 31.93 L10.11 31.2 L11.6 30.36 L13.23 29.67 L14.55 29.25 L15.94 28.93 L17.39 28.69 L19.44 28.52 L21.03 28.51 L24.1 28.76 L26 29.13 L25.8 29.67 L24.94 30.43 L23.89 31.79 L23.14 33.94 L23.15 36.22 L23.59 38.93 L23.96 39.95 L24.65 41.39 Z"/><g data-part="head"><path class="s" d="M28.5 13.5 A8 8 0 0 1 20.5 21.5 A8 8 0 0 1 12.5 13.5 A8 8 0 0 1 20.5 5.5 A8 8 0 0 1 28.5 13.5 Z"/></g><g data-part="mark"><path class="s ac liq" d="M35.3 29.4 H37.7 V35 H35.3 Z"/><path class="liq" d="M29.4 35 A7.1 7.1 0 0 0 43.6 35 M36.5 42.1 V45.4"/></g><path d="M4.5 42 L4.59 40.35 L4.89 38.58 L5.32 37.13 L6.01 35.61 L6.89 34.22 L7.95 32.97 L9.18 31.87 L10.58 30.91 L12.13 30.11 L13.83 29.47 L15.66 28.98 L17.62 28.66 L19.69 28.51 L22.1 28.55 L24.13 28.76 L26.04 29.14"/>`,
  glyph: `<path class="b" d="M4.5 42 C4.5 33.5 11 28.5 20.5 28.5 S36.5 33.5 36.5 42 Z"/><g data-part="head"><path class="b" d="M28.5 13.5 A8 8 0 0 1 20.5 21.5 A8 8 0 0 1 12.5 13.5 A8 8 0 0 1 20.5 5.5 A8 8 0 0 1 28.5 13.5 Z"/></g><path class="gap b" d="M29.4 35 L35.3 29.4 H37.7 L43.6 35 A7.1 7.1 0 0 1 29.4 35 Z"/><path class="gap b" d="M35.3 29.4 H37.7 V35 H35.3 Z"/><path class="gap i" d="M29.4 35 A7.1 7.1 0 0 0 43.6 35"/><path class="gap i" d="M36.5 42.1 V45.4"/><g data-part="mark"><path class="b" d="M35.3 29.4 H37.7 V35 H35.3 Z"/><path class="i" d="M29.4 35 A7.1 7.1 0 0 0 43.6 35"/><path class="i" d="M36.5 42.1 V45.4"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 42 C4.5 33.5 11 28.5 20.5 28.5 S36.5 33.5 36.5 42 Z" fill="#12B5CB" stroke="#12B5CB"/><g data-part="head"><path d="M28.5 13.5 A8 8 0 0 1 20.5 21.5 A8 8 0 0 1 12.5 13.5 A8 8 0 0 1 20.5 5.5 A8 8 0 0 1 28.5 13.5 Z" fill="#12B5CB" stroke="#12B5CB"/></g><path d="M29.4 35 L35.3 29.4 H37.7 L43.6 35 A7.1 7.1 0 0 1 29.4 35 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M35.3 29.4 H37.7 V35 H35.3 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M29.4 35 A7.1 7.1 0 0 0 43.6 35" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M36.5 42.1 V45.4" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M35.3 29.4 H37.7 V35 H35.3 Z" fill="#FF8F4A" stroke="#FF8F4A"/><path d="M29.4 35 A7.1 7.1 0 0 0 43.6 35" fill="none" stroke="#FF8F4A"/><path d="M36.5 42.1 V45.4" fill="none" stroke="#FF8F4A"/></g></g></svg>`,
  parts: {head: null, mark: null},
  motion: [{verb: "ring", part: "head", pivot: [20.5, 23], amp: 9, cycles: 1, tone: "none", sfx: "rustle"}, {part: "mark", verb: "press", depth: 1.8, sfx: "pop", delay: 150}],
};
