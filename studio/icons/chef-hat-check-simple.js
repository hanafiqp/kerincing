// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "chef-hat-check-simple",
  label: "Chef hat check simple",
  group: "Kitchen & dining actions",
  story: "Hat puffs up, check lands",
  color: "#FF7A45",
  accent: "#2FC274",
  body: "cloth",
  size: 0.3,
  simple: "chef-hat-check",
  line: `<g data-part="base"><path class="s" d="M11.32 23.16 A7.04 7.04 0 1 1 13.34 9.96 A8.1 8.1 0 0 1 28.66 9.96 A7.04 7.04 0 1 1 30.68 23.16"/><path class="s n" d="M30.68 30.42 L30.68 23.16 L11.32 23.16 L11.32 37.68 L22.74 37.68 L23.11 37.17 L23.24 35.74 L23.91 33.95 L24.43 33.14 L25.44 32.1 L25.79 31.79 L27.07 31.09 L27.53 30.91 L28.53 30.71 L29.51 30.62 L30.53 30.7 Z"/><path d="M11.32 23.16 L11.32 37.68 L22.99 37.68 M30.68 30.54 L30.68 23.16 M11.32 30.64 L28.69 30.64"/></g><g data-part="mark"><path class="liq" d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M11.32 23.16 A7.04 7.04 0 1 1 13.34 9.96 A8.1 8.1 0 0 1 28.66 9.96 A7.04 7.04 0 1 1 30.68 23.16"/><path class="b" d="M11.32 23.16 V37.68 H30.68 V23.16"/><path class="ko i" d="M11.32 30.64 H30.68"/></g><path class="gap i" d="M29.5 37 L34.5 42 L43.5 31.5"/><g data-part="mark"><path class="i" d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M11.32 23.16 A7.04 7.04 0 1 1 13.34 9.96 A8.1 8.1 0 0 1 28.66 9.96 A7.04 7.04 0 1 1 30.68 23.16" fill="#FF7A45" stroke="#FF7A45"/><path d="M11.32 23.16 V37.68 H30.68 V23.16" fill="#FF7A45" stroke="#FF7A45"/><path d="M11.32 30.64 H30.68" fill="none" stroke="#fff"/></g><path d="M29.5 37 L34.5 42 L43.5 31.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M29.5 37 L34.5 42 L43.5 31.5" fill="none" stroke="#2FC274"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "slide", by: [0, -2.4], hold: 50, sfx: "pop", part: "base"}, {verb: "pop", part: "mark", scale: 1.35, sfx: "success", delay: 150}],
};
