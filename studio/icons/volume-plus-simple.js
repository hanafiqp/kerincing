// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "volume-plus-simple",
  label: "Volume plus simple",
  group: "Basic devices",
  story: "Speaker thumps, plus spins in",
  color: "#14B8A6",
  accent: "#5B7CFF",
  body: "ui",
  size: 1.1,
  simple: "volume-plus",
  line: `<g data-part="base"><path class="s" d="M4.72 16.12 H11.76 L21.44 7.76 V35.04 L11.76 26.68 H4.72 Z"/><path d="M28.04 15.68 C30.5 19.02 30.5 23.78 28.04 27.12"/><path d="M33.32 9.96 L34.33 11.31 L35.31 12.92 L36.02 14.38 L36.65 16.09 L37.06 17.62 L37.36 19.39 L37.47 21.18 L37.41 22.96"/></g><g data-part="mark"><path class="liq" d="M36.5 29.5 V43.5 M29.5 36.5 H43.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M4.72 16.12 H11.76 L21.44 7.76 V35.04 L11.76 26.68 H4.72 Z"/><path class="i" d="M28.04 15.68 C30.5 19.02 30.5 23.78 28.04 27.12"/><path class="i" d="M33.32 9.96 C38.86 16.74 38.86 26.06 33.32 32.84"/></g><path class="gap i" d="M36.5 29.5 V43.5"/><path class="gap i" d="M29.5 36.5 H43.5"/><g data-part="mark"><path class="i" d="M36.5 29.5 V43.5"/><path class="i" d="M29.5 36.5 H43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M4.72 16.12 H11.76 L21.44 7.76 V35.04 L11.76 26.68 H4.72 Z" fill="#14B8A6" stroke="#14B8A6"/><path d="M28.04 15.68 C30.5 19.02 30.5 23.78 28.04 27.12" fill="none" stroke="#14B8A6"/><path d="M33.32 9.96 C38.86 16.74 38.86 26.06 33.32 32.84" fill="none" stroke="#14B8A6"/></g><path d="M36.5 29.5 V43.5" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 29.5 V43.5" fill="none" stroke="#5B7CFF"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#5B7CFF"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "pop", scale: 1.08, sfx: "touch", part: "base"}, {verb: "spin", part: "mark", pivot: [36.5, 36.5], turns: 1, duration: 520, sfx: "add", delay: 150}],
};
