// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "chef-hat-heart-simple",
  label: "Chef hat heart simple",
  group: "Kitchen & dining actions",
  story: "Hat puffs up, heart beats",
  color: "#FF7A45",
  accent: "#FF5C93",
  body: "cloth",
  size: 0.3,
  simple: "chef-hat-heart",
  line: `<g data-part="base"><path class="s" d="M11.32 23.16 A7.04 7.04 0 1 1 13.34 9.96 A8.1 8.1 0 0 1 28.66 9.96 A7.04 7.04 0 1 1 30.68 23.16"/><path class="s n" d="M30.68 25.1 L30.68 23.16 L11.32 23.16 L11.32 37.68 L23.23 37.68 L23.15 36.46 L23.02 35.83 L23.02 35.2 L23.28 33.32 L23.4 32.68 L23.81 31.47 L24.34 30.29 L25.06 29.21 L25.87 28.2 L27.32 26.92 L28.98 25.93 L30.17 25.47 Z"/><path d="M11.32 23.16 L11.32 37.68 L23.23 37.68 M11.32 30.64 L23.98 30.64"/></g><g data-part="mark"><path class="s ac" d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M11.32 23.16 A7.04 7.04 0 1 1 13.34 9.96 A8.1 8.1 0 0 1 28.66 9.96 A7.04 7.04 0 1 1 30.68 23.16"/><path class="b" d="M11.32 23.16 V37.68 H30.68 V23.16"/><path class="ko i" d="M11.32 30.64 H30.68"/></g><path class="gap b" d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z"/><g data-part="mark"><path class="i" d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M11.32 23.16 A7.04 7.04 0 1 1 13.34 9.96 A8.1 8.1 0 0 1 28.66 9.96 A7.04 7.04 0 1 1 30.68 23.16" fill="#FF7A45" stroke="#FF7A45"/><path d="M11.32 23.16 V37.68 H30.68 V23.16" fill="#FF7A45" stroke="#FF7A45"/><path d="M11.32 30.64 H30.68" fill="none" stroke="#fff"/></g><path d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z" fill="none" stroke="#FF5C93"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "slide", by: [0, -2.4], hold: 50, sfx: "pop", part: "base"}, {verb: "pop", part: "mark", scale: 1.28, beats: 2, gap: 190, tone: "beat", delay: 150}],
};
