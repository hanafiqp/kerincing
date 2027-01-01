// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "factory-plus-simple",
  label: "Factory plus simple",
  group: "Building actions",
  story: "Steam goes up, plus spins in",
  color: "#F07A3A",
  accent: "#5B7CFF",
  body: "stone",
  size: 8,
  simple: "factory-plus",
  line: `<g data-part="base"><path class="s n" d="M22.8 36.8 L7.36 36.8 L6.41 36.65 L5.96 36.46 L5.18 35.9 L4.62 35.12 L4.43 34.67 L4.28 33.72 L4.28 16.56 L15.28 23.16 L15.28 16.56 L26.28 23.16 L26.28 6.44 L36.84 6.44 L36.84 22.81 L35.97 23.21 L35.11 23.27 L33.49 23.85 L32.09 24.91 L31.01 26.28 L30.63 27.08 L30.32 27.89 L30.16 28.77 L30.15 29.71 L29.72 30.13 L27.99 30.36 L27.1 30.6 L26.3 30.98 L24.92 32.06 L24.37 32.73 L23.59 34.26 L23.28 35.07 L23.21 35.93 Z"/><path d="M23.05 36.8 L7.12 36.79 L6.41 36.65 L5.96 36.46 L5.55 36.21 L5.18 35.9 L4.87 35.53 L4.51 34.9 L4.37 34.44 L4.29 33.96 L4.28 16.56 L15.28 23.16 L15.28 16.56 L26.28 23.16 L26.28 6.44 L36.84 6.44 L36.84 23.06"/><circle class="pt" cx="12.64" cy="29.76" r="2.4"/><circle class="pt" cx="20.56" cy="29.76" r="2.4"/><circle class="pt" cx="28.48" cy="29.76" r="2.4"/></g><g data-part="mark"><path class="liq" d="M36.5 29.5 V43.5 M29.5 36.5 H43.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M4.28 33.72 V16.56 L15.28 23.16 V16.56 L26.28 23.16 V6.44 H36.84 V33.72 A3.08 3.08 0 0 1 33.76 36.8 H7.36 A3.08 3.08 0 0 1 4.28 33.72 Z"/><circle class="ko pt" cx="12.64" cy="29.76" r="2.4"/><circle class="ko pt" cx="20.56" cy="29.76" r="2.4"/><circle class="ko pt" cx="28.48" cy="29.76" r="2.4"/></g><path class="gap i" d="M36.5 29.5 V43.5"/><path class="gap i" d="M29.5 36.5 H43.5"/><g data-part="mark"><path class="i" d="M36.5 29.5 V43.5"/><path class="i" d="M29.5 36.5 H43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M4.28 33.72 V16.56 L15.28 23.16 V16.56 L26.28 23.16 V6.44 H36.84 V33.72 A3.08 3.08 0 0 1 33.76 36.8 H7.36 A3.08 3.08 0 0 1 4.28 33.72 Z" fill="#F07A3A" stroke="#F07A3A"/><circle cx="12.64" cy="29.76" r="2.4" fill="#fff"/><circle cx="20.56" cy="29.76" r="2.4" fill="#fff"/><circle cx="28.48" cy="29.76" r="2.4" fill="#fff"/></g><path d="M36.5 29.5 V43.5" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 29.5 V43.5" fill="none" stroke="#5B7CFF"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#5B7CFF"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 1.4, sfx: "steam", part: "base"}, {verb: "spin", part: "mark", pivot: [36.5, 36.5], turns: 1, duration: 520, sfx: "add", delay: 150}],
};
