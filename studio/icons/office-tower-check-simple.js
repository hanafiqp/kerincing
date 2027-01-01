// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "office-tower-check-simple",
  label: "Office tower check simple",
  group: "Travel actions",
  story: "Lift dings, check lands",
  color: "#3BA7F0",
  accent: "#2FC274",
  body: "stone",
  size: 8,
  simple: "office-tower-check",
  line: `<g data-part="base"><path class="s n" d="M22.97 37.24 L8.68 37.24 L8.68 9.08 L8.71 8.62 L8.95 7.73 L9.41 6.94 L9.71 6.59 L10.44 6.03 L11.29 5.68 L12.2 5.56 L30.26 5.59 L31.15 5.83 L31.94 6.29 L32.59 6.94 L33.05 7.73 L33.29 8.62 L33.32 9.08 L33.32 31.81 L31.69 30.99 L30.53 30.7 L29.37 30.63 L28.81 30.68 L27.66 30.9 L26.6 31.31 L25.63 31.9 L24.44 33.08 L23.41 35.05 L23.21 36.13 L23.2 36.68 Z"/><path d="M8.68 37.24 L8.69 8.84 L8.81 8.13 L8.97 7.68 L9.19 7.25 L9.63 6.68 L9.98 6.35 L10.58 5.95 L11.02 5.76 L11.48 5.63 L12.2 5.56 L30.04 5.57 L30.75 5.69 L31.42 5.95 L32.02 6.35 L32.53 6.86 L32.81 7.25 L33.12 7.9 L33.25 8.36 L33.32 9.08 L33.32 31.76 M4.28 37.24 L23 37.24 M17.48 37.24 L17.48 30.2 L24.52 30.2 L24.52 32.87"/><circle class="pt" cx="16.6" cy="21.84" r="2.4"/><circle class="pt" cx="25.4" cy="21.84" r="2.4"/><circle class="pt" cx="16.6" cy="13.48" r="2.4"/><circle class="pt" cx="25.4" cy="13.48" r="2.4"/></g><g data-part="mark"><path class="liq" d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M8.68 37.24 V9.08 A3.52 3.52 0 0 1 12.2 5.56 H29.8 A3.52 3.52 0 0 1 33.32 9.08 V37.24"/><path class="i" d="M4.28 37.24 H37.72"/><path class="ko i" d="M17.48 37.24 V30.2 H24.52 V37.24"/><circle class="ko pt" cx="16.6" cy="21.84" r="2.4"/><circle class="ko pt" cx="25.4" cy="21.84" r="2.4"/><circle class="ko pt" cx="16.6" cy="13.48" r="2.4"/><circle class="ko pt" cx="25.4" cy="13.48" r="2.4"/></g><path class="gap i" d="M29.5 37 L34.5 42 L43.5 31.5"/><g data-part="mark"><path class="i" d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M8.68 37.24 V9.08 A3.52 3.52 0 0 1 12.2 5.56 H29.8 A3.52 3.52 0 0 1 33.32 9.08 V37.24" fill="#3BA7F0" stroke="#3BA7F0"/><path d="M4.28 37.24 H37.72" fill="none" stroke="#3BA7F0"/><path d="M17.48 37.24 V30.2 H24.52 V37.24" fill="none" stroke="#fff"/><circle cx="16.6" cy="21.84" r="2.4" fill="#fff"/><circle cx="25.4" cy="21.84" r="2.4" fill="#fff"/><circle cx="16.6" cy="13.48" r="2.4" fill="#fff"/><circle cx="25.4" cy="13.48" r="2.4" fill="#fff"/></g><path d="M29.5 37 L34.5 42 L43.5 31.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M29.5 37 L34.5 42 L43.5 31.5" fill="none" stroke="#2FC274"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 1.4, sfx: "chop", part: "base"}, {verb: "pop", part: "mark", scale: 1.35, sfx: "success", delay: 150}],
};
