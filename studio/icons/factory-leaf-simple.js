// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "factory-leaf-simple",
  label: "Factory leaf simple",
  group: "Building actions",
  story: "Steam goes up, leaf flutters",
  color: "#F07A3A",
  accent: "#2FC274",
  body: "stone",
  size: 8,
  simple: "factory-leaf",
  line: `<g data-part="base"><path class="s n" d="M23.3 36.8 L7.36 36.8 L6.41 36.65 L5.96 36.46 L5.18 35.9 L4.62 35.12 L4.43 34.67 L4.28 33.72 L4.28 16.56 L15.28 23.16 L15.28 16.56 L26.28 23.16 L26.28 6.44 L36.84 6.44 L36.84 22.81 L35.95 23.41 L34.28 23.86 L32.72 24.51 L30.51 25.61 L29.18 26.52 L27.4 28.15 L26.36 29.36 L25.01 31.36 L24.4 32.85 L23.88 34.38 L23.56 35.98 Z"/><path d="M23.3 36.8 L7.12 36.79 L6.41 36.65 L5.96 36.46 L5.55 36.21 L5.18 35.9 L4.87 35.53 L4.51 34.9 L4.37 34.44 L4.29 33.96 L4.28 16.56 L15.28 23.16 L15.28 16.56 L26.28 23.16 L26.28 6.44 L36.84 6.44 L36.84 23.06"/><circle class="pt" cx="12.64" cy="29.76" r="2.4"/><circle class="pt" cx="20.56" cy="29.76" r="2.4"/></g><g data-part="mark"><path class="s ac" d="M30.4 42.6 C27.6 33 34 28.8 44.2 28.8 C44.8 39 40 45.2 30.4 42.6 Z"/><path class="liq" d="M28.4 45 L36.8 36.4"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M4.28 33.72 V16.56 L15.28 23.16 V16.56 L26.28 23.16 V6.44 H36.84 V33.72 A3.08 3.08 0 0 1 33.76 36.8 H7.36 A3.08 3.08 0 0 1 4.28 33.72 Z"/><circle class="ko pt" cx="12.64" cy="29.76" r="2.4"/><circle class="ko pt" cx="20.56" cy="29.76" r="2.4"/><circle class="ko pt" cx="28.48" cy="29.76" r="2.4"/></g><path class="gap b" d="M30.4 42.6 C27.6 33 34 28.8 44.2 28.8 C44.8 39 40 45.2 30.4 42.6 Z"/><path class="gap i" d="M28.4 45 L36.8 36.4"/><g data-part="mark"><path class="i" d="M30.4 42.6 C27.6 33 34 28.8 44.2 28.8 C44.8 39 40 45.2 30.4 42.6 Z"/><path class="i" d="M28.4 45 L36.8 36.4"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M4.28 33.72 V16.56 L15.28 23.16 V16.56 L26.28 23.16 V6.44 H36.84 V33.72 A3.08 3.08 0 0 1 33.76 36.8 H7.36 A3.08 3.08 0 0 1 4.28 33.72 Z" fill="#F07A3A" stroke="#F07A3A"/><circle cx="12.64" cy="29.76" r="2.4" fill="#fff"/><circle cx="20.56" cy="29.76" r="2.4" fill="#fff"/><circle cx="28.48" cy="29.76" r="2.4" fill="#fff"/></g><path d="M30.4 42.6 C27.6 33 34 28.8 44.2 28.8 C44.8 39 40 45.2 30.4 42.6 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M28.4 45 L36.8 36.4" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M30.4 42.6 C27.6 33 34 28.8 44.2 28.8 C44.8 39 40 45.2 30.4 42.6 Z" fill="none" stroke="#2FC274"/><path d="M28.4 45 L36.8 36.4" fill="none" stroke="#2FC274"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 1.4, sfx: "steam", part: "base"}, {part: "mark", verb: "ring", pivot: [36.5, 36.5], amp: 14, cycles: 2, tone: "none", sfx: "flap", delay: 150}],
};
