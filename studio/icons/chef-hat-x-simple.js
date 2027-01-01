// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "chef-hat-x-simple",
  label: "Chef hat x simple",
  group: "Kitchen & dining actions",
  story: "Hat puffs up, x shakes no",
  color: "#FF7A45",
  accent: "#FFC83D",
  body: "cloth",
  size: 0.3,
  simple: "chef-hat-x",
  line: `<g data-part="base"><path class="s" d="M11.32 23.16 A7.04 7.04 0 1 1 13.34 9.96 A8.1 8.1 0 0 1 28.66 9.96 A7.04 7.04 0 1 1 30.68 23.16"/><path class="s n" d="M30.68 25.1 L30.68 23.16 L11.32 23.16 L11.32 37.68 L26.71 37.68 L27.36 37.17 L27.75 36.73 L26.36 35.24 L25.95 34.66 L25.43 33.42 L25.15 32.1 L25.11 31.44 L25.47 29.52 L25.97 28.3 L26.74 27.25 L27.2 26.79 L28.25 26.01 L28.82 25.7 L30.11 25.34 Z"/><path d="M11.32 23.16 L11.32 37.68 L26.71 37.68 M11.32 30.64 L24.97 30.64"/></g><g data-part="mark"><path class="liq" d="M31.5 31.5 L42 42 M42 31.5 L31.5 42"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M11.32 23.16 A7.04 7.04 0 1 1 13.34 9.96 A8.1 8.1 0 0 1 28.66 9.96 A7.04 7.04 0 1 1 30.68 23.16"/><path class="b" d="M11.32 23.16 V37.68 H30.68 V23.16"/><path class="ko i" d="M11.32 30.64 H30.68"/></g><path class="gap i" d="M31.5 31.5 L42 42"/><path class="gap i" d="M42 31.5 L31.5 42"/><g data-part="mark"><path class="i" d="M31.5 31.5 L42 42"/><path class="i" d="M42 31.5 L31.5 42"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M11.32 23.16 A7.04 7.04 0 1 1 13.34 9.96 A8.1 8.1 0 0 1 28.66 9.96 A7.04 7.04 0 1 1 30.68 23.16" fill="#FF7A45" stroke="#FF7A45"/><path d="M11.32 23.16 V37.68 H30.68 V23.16" fill="#FF7A45" stroke="#FF7A45"/><path d="M11.32 30.64 H30.68" fill="none" stroke="#fff"/></g><path d="M31.5 31.5 L42 42" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M31.5 31.5 L42 42" fill="none" stroke="#FFC83D"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#FFC83D"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "slide", by: [0, -2.4], hold: 50, sfx: "pop", part: "base"}, {verb: "ring", part: "mark", pivot: [36.5, 36.5], style: "rattle", amp: 16, cycles: 3, tone: "none", sfx: "deny", delay: 150}],
};
