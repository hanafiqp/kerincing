// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "chef-hat-plus-simple",
  label: "Chef hat plus simple",
  group: "Kitchen & dining actions",
  story: "Hat puffs up, plus spins in",
  color: "#FF7A45",
  accent: "#5B7CFF",
  body: "cloth",
  size: 0.3,
  simple: "chef-hat-plus",
  line: `<g data-part="base"><path class="s" d="M11.32 23.16 A7.04 7.04 0 1 1 13.34 9.96 A8.1 8.1 0 0 1 28.66 9.96 A7.04 7.04 0 1 1 30.68 23.16"/><path class="s n" d="M30.68 26.55 L30.68 23.16 L11.32 23.16 L11.32 37.68 L22.74 37.68 L23.21 37.04 L23.26 35.24 L23.62 34.09 L23.84 33.54 L24.54 32.53 L24.92 32.07 L25.4 31.67 L26.93 30.69 L28.73 30.2 L29.32 30.13 L29.97 30.16 L30.13 29.72 L30.12 29.06 L30.21 28.47 L30.52 27.26 Z"/><path d="M11.32 23.16 L11.32 37.68 L22.99 37.68 M30.68 26.61 L30.68 23.16 M11.32 30.64 L26.71 30.64"/></g><g data-part="mark"><path class="liq" d="M36.5 29.5 V43.5 M29.5 36.5 H43.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M11.32 23.16 A7.04 7.04 0 1 1 13.34 9.96 A8.1 8.1 0 0 1 28.66 9.96 A7.04 7.04 0 1 1 30.68 23.16"/><path class="b" d="M11.32 23.16 V37.68 H30.68 V23.16"/><path class="ko i" d="M11.32 30.64 H30.68"/></g><path class="gap i" d="M36.5 29.5 V43.5"/><path class="gap i" d="M29.5 36.5 H43.5"/><g data-part="mark"><path class="i" d="M36.5 29.5 V43.5"/><path class="i" d="M29.5 36.5 H43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M11.32 23.16 A7.04 7.04 0 1 1 13.34 9.96 A8.1 8.1 0 0 1 28.66 9.96 A7.04 7.04 0 1 1 30.68 23.16" fill="#FF7A45" stroke="#FF7A45"/><path d="M11.32 23.16 V37.68 H30.68 V23.16" fill="#FF7A45" stroke="#FF7A45"/><path d="M11.32 30.64 H30.68" fill="none" stroke="#fff"/></g><path d="M36.5 29.5 V43.5" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 29.5 V43.5" fill="none" stroke="#5B7CFF"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#5B7CFF"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "slide", by: [0, -2.4], hold: 50, sfx: "pop", part: "base"}, {verb: "spin", part: "mark", pivot: [36.5, 36.5], turns: 1, duration: 520, sfx: "add", delay: 150}],
};
