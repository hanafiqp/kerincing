// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "trash-x-simple",
  label: "Trash x simple",
  group: "Basic tools",
  story: "Lid clangs, x shakes no",
  color: "#FF8FB8",
  accent: "#FFC83D",
  body: "metal",
  size: 1.3,
  simple: "trash-x",
  line: `<path class="s n" d="M31.92 24.66 L32.88 10.84 L9.12 10.84 L10.75 34.01 L11.01 34.93 L11.46 35.76 L12.08 36.48 L12.83 37.06 L13.7 37.45 L14.63 37.66 L15.1 37.68 L26.41 37.68 L27.36 37.11 L27.65 36.63 L26.62 35.58 L25.81 34.33 L25.47 33.64 L25.19 32.25 L25.18 30.82 L25.74 28.77 L26.08 28.15 L26.95 27.04 L27.46 26.55 L29.3 25.49 L29.98 25.3 L31.4 25.12 Z"/><g data-part="lid"><path d="M5.6 10.84 H36.4 M15.72 10.84 V7.76 A2.64 2.64 0 0 1 18.36 5.12 H23.64 A2.64 2.64 0 0 1 26.28 7.76 V10.84"/></g><path d="M9.12 10.84 L10.72 33.79 L10.94 34.74 L11.37 35.63 L11.99 36.4 L12.76 37.01 L13.65 37.44 L14.61 37.65 L26.65 37.68 M31.9 24.9 L32.88 10.84 M17.48 18.76 L17.48 29.32 M24.52 18.76 L24.52 29.32"/><g data-part="mark"><path class="liq" d="M31.5 31.5 L42 42 M42 31.5 L31.5 42"/></g>`,
  glyph: `<path class="b" d="M9.12 10.84 L10.7 33.54 A4.4 4.4 0 0 0 15.1 37.68 H26.9 A4.4 4.4 0 0 0 31.3 33.54 L32.88 10.84"/><g data-part="lid"><path class="i" d="M5.6 10.84 H36.4"/><path class="i" d="M15.72 10.84 V7.76 A2.64 2.64 0 0 1 18.36 5.12 H23.64 A2.64 2.64 0 0 1 26.28 7.76 V10.84"/></g><path class="ko i" d="M17.48 18.76 V29.32"/><path class="ko i" d="M24.52 18.76 V29.32"/><path class="gap i" d="M31.5 31.5 L42 42"/><path class="gap i" d="M42 31.5 L31.5 42"/><g data-part="mark"><path class="i" d="M31.5 31.5 L42 42"/><path class="i" d="M42 31.5 L31.5 42"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9.12 10.84 L10.7 33.54 A4.4 4.4 0 0 0 15.1 37.68 H26.9 A4.4 4.4 0 0 0 31.3 33.54 L32.88 10.84" fill="#FF8FB8" stroke="#FF8FB8"/><g data-part="lid"><path d="M5.6 10.84 H36.4" fill="none" stroke="#FF8FB8"/><path d="M15.72 10.84 V7.76 A2.64 2.64 0 0 1 18.36 5.12 H23.64 A2.64 2.64 0 0 1 26.28 7.76 V10.84" fill="none" stroke="#FF8FB8"/></g><path d="M17.48 18.76 V29.32" fill="none" stroke="#fff"/><path d="M24.52 18.76 V29.32" fill="none" stroke="#fff"/><path d="M31.5 31.5 L42 42" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M31.5 31.5 L42 42" fill="none" stroke="#FFC83D"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#FFC83D"/></g></g></svg>`,
  parts: {lid: null, mark: null},
  motion: [{verb: "open", part: "lid", hinge: [36.4, 10.8], angle: 16, hold: 60, material: "hard", sfx: "touch"}, {verb: "ring", part: "mark", pivot: [36.5, 36.5], style: "rattle", amp: 16, cycles: 3, tone: "none", sfx: "deny", delay: 150}],
};
