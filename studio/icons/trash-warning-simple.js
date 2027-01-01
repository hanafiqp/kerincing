// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "trash-warning-simple",
  label: "Trash warning simple",
  group: "Find & link",
  story: "Lid clangs, warning wobbles",
  color: "#FF8FB8",
  accent: "#FFC83D",
  body: "metal",
  size: 1.3,
  simple: "trash-warning",
  line: `<path class="s n" d="M32.02 23.18 L32.88 10.84 L9.12 10.84 L10.75 34.01 L11.01 34.93 L11.46 35.76 L12.08 36.48 L12.83 37.06 L13.7 37.45 L14.63 37.66 L15.1 37.68 L26.9 37.68 L27.37 37.66 L28.3 37.45 L29.17 37.06 L29.56 36.79 L30.16 36.2 L30.1 28.47 L30.26 26.8 L30.81 25.36 L31.65 24.13 Z"/><g data-part="lid"><path d="M5.6 10.84 H36.4 M15.72 10.84 V7.76 A2.64 2.64 0 0 1 18.36 5.12 H23.64 A2.64 2.64 0 0 1 26.28 7.76 V10.84"/></g><path d="M9.12 10.84 L10.72 33.79 L10.87 34.51 L11.03 34.97 L11.25 35.42 L11.66 36.03 L12.36 36.73 L13.19 37.25 L14.12 37.57 L15.1 37.68 L27.39 37.65 L28.12 37.51 L28.81 37.25 L29.45 36.87 L30.01 36.4 M32 23.42 L32.88 10.84 M17.48 18.76 L17.48 29.32 M24.52 18.76 L24.52 29.32"/><g data-part="mark"><path class="liq" d="M36.5 28.2 V37"/><circle class="pt ac" cx="36.5" cy="43.4" r="2.5"/></g>`,
  glyph: `<path class="b" d="M9.12 10.84 L10.7 33.54 A4.4 4.4 0 0 0 15.1 37.68 H26.9 A4.4 4.4 0 0 0 31.3 33.54 L32.88 10.84"/><g data-part="lid"><path class="i" d="M5.6 10.84 H36.4"/><path class="i" d="M15.72 10.84 V7.76 A2.64 2.64 0 0 1 18.36 5.12 H23.64 A2.64 2.64 0 0 1 26.28 7.76 V10.84"/></g><path class="ko i" d="M17.48 18.76 V29.32"/><path class="ko i" d="M24.52 18.76 V29.32"/><path class="gap i" d="M36.5 28.2 V37"/><path class="gap b" d="M39 43.4 A2.5 2.5 0 0 1 36.5 45.9 A2.5 2.5 0 0 1 34 43.4 A2.5 2.5 0 0 1 36.5 40.9 A2.5 2.5 0 0 1 39 43.4 Z"/><g data-part="mark"><path class="i" d="M36.5 28.2 V37"/><circle class="pt" cx="36.5" cy="43.4" r="2.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9.12 10.84 L10.7 33.54 A4.4 4.4 0 0 0 15.1 37.68 H26.9 A4.4 4.4 0 0 0 31.3 33.54 L32.88 10.84" fill="#FF8FB8" stroke="#FF8FB8"/><g data-part="lid"><path d="M5.6 10.84 H36.4" fill="none" stroke="#FF8FB8"/><path d="M15.72 10.84 V7.76 A2.64 2.64 0 0 1 18.36 5.12 H23.64 A2.64 2.64 0 0 1 26.28 7.76 V10.84" fill="none" stroke="#FF8FB8"/></g><path d="M17.48 18.76 V29.32" fill="none" stroke="#fff"/><path d="M24.52 18.76 V29.32" fill="none" stroke="#fff"/><path d="M36.5 28.2 V37" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M39 43.4 A2.5 2.5 0 0 1 36.5 45.9 A2.5 2.5 0 0 1 34 43.4 A2.5 2.5 0 0 1 36.5 40.9 A2.5 2.5 0 0 1 39 43.4 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 28.2 V37" fill="none" stroke="#FFC83D"/><circle cx="36.5" cy="43.4" r="2.5" fill="#FFC83D"/></g></g></svg>`,
  parts: {lid: null, mark: null},
  motion: [{verb: "open", part: "lid", hinge: [36.4, 10.8], angle: 16, hold: 60, material: "hard"}, {verb: "ring", part: "mark", pivot: [36.5, 36.5], amp: 15, cycles: 3, tone: "none", sfx: "alert", delay: 150}],
};
