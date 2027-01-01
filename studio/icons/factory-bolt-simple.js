// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "factory-bolt-simple",
  label: "Factory bolt simple",
  group: "Building actions",
  story: "Steam goes up, bolt zaps",
  color: "#F07A3A",
  accent: "#5B7CFF",
  body: "stone",
  size: 8,
  simple: "factory-bolt",
  line: `<g data-part="base"><path class="s n" d="M24.79 36.8 L7.36 36.8 L6.41 36.65 L5.96 36.46 L5.18 35.9 L4.62 35.12 L4.43 34.67 L4.28 33.72 L4.28 16.56 L15.28 23.16 L15.28 16.56 L26.28 23.16 L26.28 6.44 L36.84 6.44 L36.84 21.82 L35.04 22.88 L34.26 23.59 L32.37 25.76 L31.39 27.08 L30.45 28.14 L29.23 29.74 L27.54 31.72 L26.29 33.39 L25.57 34.65 L25.37 35.35 L25.31 36.07 Z"/><path d="M25.04 36.8 L7.12 36.79 L6.41 36.65 L5.96 36.46 L5.55 36.21 L5.18 35.9 L4.87 35.53 L4.51 34.9 L4.37 34.44 L4.29 33.96 L4.28 16.56 L15.28 23.16 L15.28 16.56 L26.28 23.16 L26.28 6.44 L36.84 6.44 L36.84 21.82"/><circle class="pt" cx="12.64" cy="29.76" r="2.4"/><circle class="pt" cx="20.56" cy="29.76" r="2.4"/><circle class="pt" cx="28.48" cy="29.76" r="2.4"/></g><g data-part="mark"><path class="liq" d="M38.8 28 L31.6 36.8 H41.4 L34.2 45.2"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M4.28 33.72 V16.56 L15.28 23.16 V16.56 L26.28 23.16 V6.44 H36.84 V33.72 A3.08 3.08 0 0 1 33.76 36.8 H7.36 A3.08 3.08 0 0 1 4.28 33.72 Z"/><circle class="ko pt" cx="12.64" cy="29.76" r="2.4"/><circle class="ko pt" cx="20.56" cy="29.76" r="2.4"/><circle class="ko pt" cx="28.48" cy="29.76" r="2.4"/></g><path class="gap i" d="M38.8 28 L31.6 36.8 H41.4 L34.2 45.2"/><g data-part="mark"><path class="i" d="M38.8 28 L31.6 36.8 H41.4 L34.2 45.2"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M4.28 33.72 V16.56 L15.28 23.16 V16.56 L26.28 23.16 V6.44 H36.84 V33.72 A3.08 3.08 0 0 1 33.76 36.8 H7.36 A3.08 3.08 0 0 1 4.28 33.72 Z" fill="#F07A3A" stroke="#F07A3A"/><circle cx="12.64" cy="29.76" r="2.4" fill="#fff"/><circle cx="20.56" cy="29.76" r="2.4" fill="#fff"/><circle cx="28.48" cy="29.76" r="2.4" fill="#fff"/></g><path d="M38.8 28 L31.6 36.8 H41.4 L34.2 45.2" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M38.8 28 L31.6 36.8 H41.4 L34.2 45.2" fill="none" stroke="#5B7CFF"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 1.4, sfx: "steam", part: "base"}, {verb: "pop", part: "mark", scale: 1.35, sfx: "zap", delay: 150}],
};
