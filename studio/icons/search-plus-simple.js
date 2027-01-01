// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "search-plus-simple",
  label: "Search plus simple",
  group: "Find & link",
  story: "Lens looks round, plus spins in",
  color: "#2F9BFF",
  body: "glass",
  size: 0.8,
  simple: "search-plus",
  line: `<g data-part="base"><path class="liq" d="M31.12 18.76 A12.76 12.76 0 0 1 18.36 31.52 A12.76 12.76 0 0 1 5.6 18.76 A12.76 12.76 0 0 1 18.36 6 A12.76 12.76 0 0 1 31.12 18.76 Z"/><path class="liq" d="M27.6 28 L29.69 30.09"/></g><g data-part="mark"><path class="liq" d="M36.5 29.5 V43.5 M29.5 36.5 H43.5"/></g>`,
  glyph: `<g data-part="base"><path class="i o" d="M31.12 18.76 A12.76 12.76 0 0 1 18.36 31.52 A12.76 12.76 0 0 1 5.6 18.76 A12.76 12.76 0 0 1 18.36 6 A12.76 12.76 0 0 1 31.12 18.76 Z"/><path class="i o" d="M27.6 28 L36.84 37.24"/></g><path class="gap i" d="M36.5 29.5 V43.5"/><path class="gap i" d="M29.5 36.5 H43.5"/><g data-part="mark"><path class="i o" d="M36.5 29.5 V43.5"/><path class="i o" d="M29.5 36.5 H43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M31.12 18.76 A12.76 12.76 0 0 1 18.36 31.52 A12.76 12.76 0 0 1 5.6 18.76 A12.76 12.76 0 0 1 18.36 6 A12.76 12.76 0 0 1 31.12 18.76 Z" fill="none" stroke="#2F9BFF" stroke-width="4.8"/><path d="M27.6 28 L36.84 37.24" fill="none" stroke="#2F9BFF" stroke-width="4.8"/></g><path d="M36.5 29.5 V43.5" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 29.5 V43.5" fill="none" stroke="#2F9BFF" stroke-width="4.8"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#2F9BFF" stroke-width="4.8"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "slide", by: [-3, -2], hold: 50, material: "whoosh", part: "base"}, {verb: "spin", part: "mark", pivot: [36.5, 36.5], turns: 1, duration: 520, sfx: "add", delay: 150}],
};
