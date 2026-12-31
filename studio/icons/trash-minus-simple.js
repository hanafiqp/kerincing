// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "trash-minus-simple",
  label: "Trash minus simple",
  group: "Find & link",
  story: "Lid clangs, minus slides",
  color: "#FF8FB8",
  accent: "#FF8F4A",
  body: "metal",
  size: 1.3,
  simple: "trash-minus",
  line: `<path class="s n" d="M31.54 30.09 L32.88 10.84 L9.12 10.84 L10.75 34.01 L10.86 34.48 L11.21 35.36 L11.46 35.76 L12.08 36.48 L12.83 37.06 L13.26 37.28 L13.7 37.45 L14.63 37.66 L22.97 37.68 L23.21 37.12 L23.28 35 L23.64 33.99 L23.85 33.5 L24.17 33.05 L25.61 31.47 L26.48 30.86 L28.03 30.29 L29.16 30.16 L31.16 30.14 Z"/><g data-part="lid"><path d="M5.6 10.84 H36.4 M15.72 10.84 V7.76 A2.64 2.64 0 0 1 18.36 5.12 H23.64 A2.64 2.64 0 0 1 26.28 7.76 V10.84"/></g><path d="M9.12 10.84 L10.7 33.54 L10.81 34.27 L11.13 35.2 L11.66 36.03 L12.36 36.73 L13.19 37.25 L14.12 37.57 L15.1 37.68 L22.97 37.68 M31.54 30.09 L32.88 10.84 M17.48 18.76 L17.48 29.32 M24.52 18.76 L24.52 29.32"/><g data-part="mark"><path class="liq" d="M29.5 36.5 H43.5"/></g>`,
  glyph: `<path class="b" d="M9.12 10.84 L10.7 33.54 A4.4 4.4 0 0 0 15.1 37.68 H26.9 A4.4 4.4 0 0 0 31.3 33.54 L32.88 10.84"/><path class="gap i" d="M29.5 36.5 H43.5"/><g data-part="lid"><path class="i" d="M5.6 10.84 H36.4"/><path class="i" d="M15.72 10.84 V7.76 A2.64 2.64 0 0 1 18.36 5.12 H23.64 A2.64 2.64 0 0 1 26.28 7.76 V10.84"/></g><g data-part="mark"><path class="i" d="M29.5 36.5 H43.5"/></g><path class="ko i" d="M17.48 18.76 V29.32"/><path class="ko i" d="M24.52 18.76 V29.32"/>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9.12 10.84 L10.7 33.54 A4.4 4.4 0 0 0 15.1 37.68 H26.9 A4.4 4.4 0 0 0 31.3 33.54 L32.88 10.84" fill="#FF8FB8" stroke="#FF8FB8"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="lid"><path d="M5.6 10.84 H36.4" fill="none" stroke="#FF8FB8"/><path d="M15.72 10.84 V7.76 A2.64 2.64 0 0 1 18.36 5.12 H23.64 A2.64 2.64 0 0 1 26.28 7.76 V10.84" fill="none" stroke="#FF8FB8"/></g><g data-part="mark"><path d="M29.5 36.5 H43.5" fill="none" stroke="#FF8F4A"/></g><path d="M17.48 18.76 V29.32" fill="none" stroke="#fff"/><path d="M24.52 18.76 V29.32" fill="none" stroke="#fff"/></g></svg>`,
  parts: {lid: null, mark: null},
  motion: [{verb: "open", part: "lid", hinge: [36.4, 10.8], angle: 16, hold: 60, material: "hard"}, {verb: "slide", part: "mark", by: [-4, 0], hold: 90, sfx: "remove", delay: 150}],
};
