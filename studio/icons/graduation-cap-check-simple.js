// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "graduation-cap-check-simple",
  label: "Graduation cap check simple",
  group: "Work & school",
  story: "Cap is thrown, check lands",
  color: "#5B6BB5",
  accent: "#2FC274",
  body: "cloth",
  size: 0.6,
  simple: "graduation-cap-check",
  line: `<g data-part="base0"><path class="s" d="M21 9.08 L3.4 17 L21 24.92 L21.23 24.82 L38.6 17 L21 9.08 Z"/><path d="M10.44 20.52 L10.44 29.32 L10.98 29.85 L12.29 30.95 L13.68 31.87 L15.15 32.6 L16.02 32.93 L16.91 33.2 L18.54 33.54 L20.5 33.71 L22.49 33.66 L24.16 33.42 M30.28 30.51 L31.56 29.32 L31.56 20.52 M38.6 17 L38.6 26.68"/></g><g data-part="mark"><path class="liq" d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  glyph: `<g data-part="base0"><path class="b" d="M21 9.08 L3.4 17 l17.6 7.92 l17.6 -7.92 Z"/><path class="i" d="M10.44 20.52 v8.8 c2.9 2.99 6.42 4.4 10.56 4.4 s7.66 -1.41 10.56 -4.4 V20.52"/><path class="i" d="M38.6 17 v9.68"/></g><path class="gap i" d="M29.5 37 L34.5 42 L43.5 31.5"/><g data-part="mark"><path class="i" d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base0"><path d="M21 9.08 L3.4 17 l17.6 7.92 l17.6 -7.92 Z" fill="#5B6BB5" stroke="#5B6BB5"/><path d="M10.44 20.52 v8.8 c2.9 2.99 6.42 4.4 10.56 4.4 s7.66 -1.41 10.56 -4.4 V20.52" fill="none" stroke="#5B6BB5"/><path d="M38.6 17 v9.68" fill="none" stroke="#5B6BB5"/></g><path d="M29.5 37 L34.5 42 L43.5 31.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M29.5 37 L34.5 42 L43.5 31.5" fill="none" stroke="#2FC274"/></g></g></svg>`,
  parts: {base0: null, mark: null},
  motion: [{verb: "slide", by: [0, -4], hold: 50, sfx: "swoosh", part: "base0"}, {verb: "pop", part: "mark", scale: 1.35, sfx: "success", delay: 150}],
};
