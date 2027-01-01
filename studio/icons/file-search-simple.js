// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "file-search-simple",
  label: "Search files simple",
  group: "Files & documents",
  story: "Magnifier glides over the page, lens glints",
  color: "#22B8CF",
  accent: "#FF922B",
  simple: "file-search",
  line: `<path class="s n" d="M36 20 L36 15.5 L25 4.5 L11 4.5 L10.02 4.6 L8.64 5.09 L7.46 5.96 L6.84 6.72 L6.38 7.59 L6.02 9.01 L6.02 36.99 L6.38 38.41 L6.84 39.28 L7.46 40.04 L8.22 40.66 L9.09 41.12 L10.51 41.48 L23 41.5 L22.53 40.43 L21.83 39.45 L21.31 38.36 L20.87 37.21 L20.54 36.01 L20.3 34.77 L20.18 33.5 L20.16 32.2 L20.36 30.92 L20.57 29.62 L20.99 28.36 L21.52 27.14 L22.98 24.9 L23.88 23.92 L24.87 23.01 L27.1 21.55 L28.32 21.01 L29.57 20.59 L30.87 20.37 L32.16 20.17 L33.45 20.18 L34.72 20.3 Z"/><path d="M36 20.25 L36 15.5 L25 4.5 L11 4.5 L10.27 4.55 L9.55 4.72 L9.09 4.88 L8.22 5.34 L7.46 5.96 L6.98 6.52 L6.71 6.93 L6.38 7.59 L6.15 8.29 L6.05 8.77 L6 9.5 L6 36.5 L6.02 36.99 L6.15 37.71 L6.48 38.64 L6.71 39.07 L7.13 39.67 L7.64 40.2 L8.02 40.52 L8.64 40.91 L9.09 41.12 L9.79 41.35 L10.27 41.45 L11 41.5 L23.25 41.5 M25 4.5 L25 15.5 L36 15.5"/><g data-part="glass"><g data-part="lens"><path d="M39.5 33 A6.5 6.5 0 0 1 33 39.5 A6.5 6.5 0 0 1 26.5 33 A6.5 6.5 0 0 1 33 26.5 A6.5 6.5 0 0 1 39.5 33 Z"/></g><path d="M38 38 L43.5 43.5"/></g>`,
  glyph: `<path class="b" d="M25 4.5 H11 A5 5 0 0 0 6 9.5 V36.5 A5 5 0 0 0 11 41.5 H31 A5 5 0 0 0 36 36.5 V15.5 Z"/><path class="ko i" d="M25 4.5 V15.5 H36"/><path class="gap b" d="M39.5 33 A6.5 6.5 0 0 1 33 39.5 A6.5 6.5 0 0 1 26.5 33 A6.5 6.5 0 0 1 33 26.5 A6.5 6.5 0 0 1 39.5 33 Z"/><path class="gap i" d="M38 38 L43.5 43.5"/><g data-part="glass"><g data-part="lens"><path class="i" d="M39.5 33 A6.5 6.5 0 0 1 33 39.5 A6.5 6.5 0 0 1 26.5 33 A6.5 6.5 0 0 1 33 26.5 A6.5 6.5 0 0 1 39.5 33 Z"/></g><path class="i" d="M38 38 L43.5 43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M25 4.5 H11 A5 5 0 0 0 6 9.5 V36.5 A5 5 0 0 0 11 41.5 H31 A5 5 0 0 0 36 36.5 V15.5 Z" fill="#22B8CF" stroke="#22B8CF"/><path d="M25 4.5 V15.5 H36" fill="none" stroke="#fff"/><path d="M39.5 33 A6.5 6.5 0 0 1 33 39.5 A6.5 6.5 0 0 1 26.5 33 A6.5 6.5 0 0 1 33 26.5 A6.5 6.5 0 0 1 39.5 33 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M38 38 L43.5 43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="glass"><g data-part="lens"><path d="M39.5 33 A6.5 6.5 0 0 1 33 39.5 A6.5 6.5 0 0 1 26.5 33 A6.5 6.5 0 0 1 33 26.5 A6.5 6.5 0 0 1 39.5 33 Z" fill="none" stroke="#22B8CF"/></g><path d="M38 38 L43.5 43.5" fill="none" stroke="#22B8CF"/></g></g></svg>`,
  parts: {glass: null, lens: "glass"},
  motion: [{verb: "slide", part: "glass", by: [-2.4, -2.4], hold: 420, material: "none"}, {verb: "pop", part: "lens", scale: 1.15, delay: 300, sfx: "sparkle"}],
};
