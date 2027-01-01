// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "trash-check-simple",
  label: "Trash check simple",
  group: "Basic tools",
  story: "Lid clangs, check lands",
  color: "#FF8FB8",
  accent: "#2FC274",
  body: "metal",
  size: 1.3,
  simple: "trash-check",
  line: `<path class="s n" d="M31.51 30.58 L32.88 10.84 L9.12 10.84 L10.75 34.01 L10.86 34.48 L11.21 35.36 L11.46 35.76 L12.08 36.48 L12.83 37.06 L13.26 37.28 L13.7 37.45 L14.63 37.66 L22.97 37.68 L23.2 36.64 L23.21 36.13 L23.4 35.13 L23.57 34.64 L24.62 32.88 L24.96 32.49 L25.77 31.83 L26.71 31.31 L28.13 30.75 L29.76 30.63 L30.29 30.66 L31.36 30.88 Z"/><g data-part="lid"><path d="M5.6 10.84 H36.4 M15.72 10.84 V7.76 A2.64 2.64 0 0 1 18.36 5.12 H23.64 A2.64 2.64 0 0 1 26.28 7.76 V10.84"/></g><path d="M9.12 10.84 L10.7 33.54 L10.81 34.27 L11.13 35.2 L11.66 36.03 L12.36 36.73 L13.19 37.25 L14.12 37.57 L15.1 37.68 L22.97 37.68 M31.49 30.83 L32.88 10.84 M17.48 18.76 L17.48 29.32 M24.52 18.76 L24.52 29.32"/><g data-part="mark"><path class="liq" d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  glyph: `<path class="b" d="M9.12 10.84 L10.7 33.54 A4.4 4.4 0 0 0 15.1 37.68 H26.9 A4.4 4.4 0 0 0 31.3 33.54 L32.88 10.84"/><g data-part="lid"><path class="i" d="M5.6 10.84 H36.4"/><path class="i" d="M15.72 10.84 V7.76 A2.64 2.64 0 0 1 18.36 5.12 H23.64 A2.64 2.64 0 0 1 26.28 7.76 V10.84"/></g><path class="ko i" d="M17.48 18.76 V29.32"/><path class="ko i" d="M24.52 18.76 V29.32"/><path class="gap i" d="M29.5 37 L34.5 42 L43.5 31.5"/><g data-part="mark"><path class="i" d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9.12 10.84 L10.7 33.54 A4.4 4.4 0 0 0 15.1 37.68 H26.9 A4.4 4.4 0 0 0 31.3 33.54 L32.88 10.84" fill="#FF8FB8" stroke="#FF8FB8"/><g data-part="lid"><path d="M5.6 10.84 H36.4" fill="none" stroke="#FF8FB8"/><path d="M15.72 10.84 V7.76 A2.64 2.64 0 0 1 18.36 5.12 H23.64 A2.64 2.64 0 0 1 26.28 7.76 V10.84" fill="none" stroke="#FF8FB8"/></g><path d="M17.48 18.76 V29.32" fill="none" stroke="#fff"/><path d="M24.52 18.76 V29.32" fill="none" stroke="#fff"/><path d="M29.5 37 L34.5 42 L43.5 31.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M29.5 37 L34.5 42 L43.5 31.5" fill="none" stroke="#2FC274"/></g></g></svg>`,
  parts: {lid: null, mark: null},
  motion: [{verb: "open", part: "lid", hinge: [36.4, 10.8], angle: 16, hold: 60, material: "hard", sfx: "touch"}, {verb: "pop", part: "mark", scale: 1.35, sfx: "success", delay: 150}],
};
