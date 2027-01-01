// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "broom-plus-simple",
  label: "Broom plus simple",
  group: "Laundry & cleaning actions",
  story: "Broom sweeps, plus spins in",
  color: "#F59F00",
  accent: "#5B7CFF",
  body: "wood",
  size: 0.4,
  simple: "broom-plus",
  line: `<g data-part="base"><path class="s" d="M13.57 17.98 C16.37 15.18 19.79 14.87 21.98 17.04 L25.71 20.78 C27.88 22.96 27.57 26.38 24.78 29.18 L18.24 39.45 L3.3 24.52 Z"/><path d="M35.66 7.09 L23.84 18.91 M13.57 17.98 L24.78 29.18 M19.18 23.57 L10.77 31.98"/></g><g data-part="mark"><path class="liq" d="M36.5 29.5 V43.5 M29.5 36.5 H43.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M13.57 17.98 C16.37 15.18 19.79 14.87 21.98 17.04 L25.71 20.78 C27.88 22.96 27.57 26.38 24.78 29.18 L18.24 39.45 L3.3 24.52 Z"/><path class="i" d="M35.66 7.09 L23.84 18.91"/><path class="ko i" d="M13.57 17.98 L24.78 29.18"/><path class="ko i" d="M19.18 23.57 L10.77 31.98"/></g><g data-part="mark"><path class="i" d="M36.5 29.5 V43.5"/><path class="i" d="M29.5 36.5 H43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M13.57 17.98 C16.37 15.18 19.79 14.87 21.98 17.04 L25.71 20.78 C27.88 22.96 27.57 26.38 24.78 29.18 L18.24 39.45 L3.3 24.52 Z" fill="#F59F00" stroke="#F59F00"/><path d="M35.66 7.09 L23.84 18.91" fill="none" stroke="#F59F00"/><path d="M13.57 17.98 L24.78 29.18" fill="none" stroke="#fff"/><path d="M19.18 23.57 L10.77 31.98" fill="none" stroke="#fff"/></g><g data-part="mark"><path d="M36.5 29.5 V43.5" fill="none" stroke="#5B7CFF"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#5B7CFF"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 42], amp: 8, cycles: 1, tone: "none", sfx: "swoosh", part: "base"}, {verb: "spin", part: "mark", pivot: [36.5, 36.5], turns: 1, duration: 520, sfx: "add", delay: 150}],
};
