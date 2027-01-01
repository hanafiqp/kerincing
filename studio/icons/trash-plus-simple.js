// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "trash-plus-simple",
  label: "Trash plus simple",
  group: "Find & link",
  story: "Lid clangs, plus spins in",
  color: "#FF8FB8",
  accent: "#5B7CFF",
  body: "metal",
  size: 1.3,
  simple: "trash-plus",
  line: `<path class="s n" d="M31.92 24.66 L32.88 10.84 L9.12 10.84 L10.75 34.01 L11.01 34.93 L11.46 35.76 L12.08 36.48 L12.83 37.06 L13.7 37.45 L14.63 37.66 L22.97 37.68 L23.21 36.97 L23.23 35.6 L23.59 34.27 L23.82 33.63 L24.56 32.47 L26.12 31.1 L27.4 30.5 L28.04 30.27 L28.76 30.16 L30.16 30.11 L30.16 28.64 L30.51 27.27 L30.8 26.63 L31.56 25.46 Z"/><g data-part="lid"><path d="M5.6 10.84 H36.4 M15.72 10.84 V7.76 A2.64 2.64 0 0 1 18.36 5.12 H23.64 A2.64 2.64 0 0 1 26.28 7.76 V10.84"/></g><path d="M9.12 10.84 L10.7 33.54 L10.81 34.27 L11.13 35.2 L11.66 36.03 L12.36 36.73 L13.19 37.25 L14.12 37.57 L15.1 37.68 L22.97 37.68 M31.9 24.9 L32.88 10.84 M17.48 18.76 L17.48 29.32 M24.52 18.76 L24.52 29.32"/><g data-part="mark"><path class="liq" d="M36.5 29.5 V43.5 M29.5 36.5 H43.5"/></g>`,
  glyph: `<path class="b" d="M9.12 10.84 L10.7 33.54 A4.4 4.4 0 0 0 15.1 37.68 H26.9 A4.4 4.4 0 0 0 31.3 33.54 L32.88 10.84"/><path class="gap i" d="M36.5 29.5 V43.5"/><path class="gap i" d="M29.5 36.5 H43.5"/><g data-part="lid"><path class="i" d="M5.6 10.84 H36.4"/><path class="i" d="M15.72 10.84 V7.76 A2.64 2.64 0 0 1 18.36 5.12 H23.64 A2.64 2.64 0 0 1 26.28 7.76 V10.84"/></g><g data-part="mark"><path class="i" d="M36.5 29.5 V43.5"/><path class="i" d="M29.5 36.5 H43.5"/></g><path class="ko i" d="M17.48 18.76 V29.32"/><path class="ko i" d="M24.52 18.76 V29.32"/>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9.12 10.84 L10.7 33.54 A4.4 4.4 0 0 0 15.1 37.68 H26.9 A4.4 4.4 0 0 0 31.3 33.54 L32.88 10.84" fill="#FF8FB8" stroke="#FF8FB8"/><path d="M36.5 29.5 V43.5" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="lid"><path d="M5.6 10.84 H36.4" fill="none" stroke="#FF8FB8"/><path d="M15.72 10.84 V7.76 A2.64 2.64 0 0 1 18.36 5.12 H23.64 A2.64 2.64 0 0 1 26.28 7.76 V10.84" fill="none" stroke="#FF8FB8"/></g><g data-part="mark"><path d="M36.5 29.5 V43.5" fill="none" stroke="#5B7CFF"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#5B7CFF"/></g><path d="M17.48 18.76 V29.32" fill="none" stroke="#fff"/><path d="M24.52 18.76 V29.32" fill="none" stroke="#fff"/></g></svg>`,
  parts: {lid: null, mark: null},
  motion: [{verb: "open", part: "lid", hinge: [36.4, 10.8], angle: 16, hold: 60, material: "hard"}, {verb: "spin", part: "mark", pivot: [36.5, 36.5], turns: 1, duration: 520, sfx: "add", delay: 150}],
};
