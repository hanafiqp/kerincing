// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "iron-warning-simple",
  label: "Iron warning simple",
  group: "Laundry & cleaning actions",
  story: "Iron glides, warning wobbles",
  color: "#3BA4F5",
  accent: "#FFC83D",
  body: "metal",
  size: 0.6,
  simple: "iron-warning",
  line: `<g data-part="base"><path class="s n" d="M29.73 34.16 L4.28 34.16 L4.56 31.7 L5.13 29.44 L5.99 27.4 L6.63 26.29 L7.36 25.25 L8.76 23.71 L9.71 22.9 L10.73 22.18 L12.59 21.17 L13.79 20.68 L15.05 20.29 L17.27 19.83 L19.15 19.66 L33.32 19.64 L34.03 21.98 L33.52 22.55 L32.48 23.22 L31.2 24.63 L30.59 25.81 L30.24 27.16 L30.13 27.83 L30.11 29.23 L30.18 34.04 Z"/><path d="M29.98 34.16 L4.28 34.16 L4.38 32.89 L4.56 31.67 L4.82 30.51 L5.22 29.19 L5.92 27.55 L6.78 26.05 L7.81 24.7 L8.38 24.08 L9.14 23.37 L10.48 22.34 L11.94 21.48 L13.53 20.78 L15.44 20.18 L17.48 19.81 L19.39 19.65 L33.32 19.64 L34.11 22.26 M33.32 19.64 L31.56 12.07 L31.41 11.61 L31.22 11.18 L30.82 10.58 L30.33 10.06 L29.75 9.64 L28.87 9.25 L27.93 9.09 L14.84 9.08"/><circle class="pt" cx="24.08" cy="26.86" r="2.4"/></g><g data-part="mark"><path class="liq" d="M36.5 28.2 V37"/><circle class="pt ac" cx="36.5" cy="43.4" r="2.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M4.28 34.16 C4.72 24.92 11.32 19.64 20.12 19.64 H33.32 L37.72 34.16 Z"/><path class="i" d="M33.32 19.64 L31.56 12.07 A3.96 3.96 0 0 0 27.69 9.08 H14.84"/><circle class="ko pt" cx="24.08" cy="26.86" r="2.4"/></g><path class="gap i" d="M36.5 28.2 V37"/><path class="gap b" d="M39 43.4 A2.5 2.5 0 0 1 36.5 45.9 A2.5 2.5 0 0 1 34 43.4 A2.5 2.5 0 0 1 36.5 40.9 A2.5 2.5 0 0 1 39 43.4 Z"/><g data-part="mark"><path class="i" d="M36.5 28.2 V37"/><circle class="pt" cx="36.5" cy="43.4" r="2.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M4.28 34.16 C4.72 24.92 11.32 19.64 20.12 19.64 H33.32 L37.72 34.16 Z" fill="#3BA4F5" stroke="#3BA4F5"/><path d="M33.32 19.64 L31.56 12.07 A3.96 3.96 0 0 0 27.69 9.08 H14.84" fill="none" stroke="#3BA4F5"/><circle cx="24.08" cy="26.86" r="2.4" fill="#fff"/></g><path d="M36.5 28.2 V37" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M39 43.4 A2.5 2.5 0 0 1 36.5 45.9 A2.5 2.5 0 0 1 34 43.4 A2.5 2.5 0 0 1 36.5 40.9 A2.5 2.5 0 0 1 39 43.4 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 28.2 V37" fill="none" stroke="#FFC83D"/><circle cx="36.5" cy="43.4" r="2.5" fill="#FFC83D"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "slide", by: [-3, 0], hold: 50, part: "base"}, {verb: "ring", part: "mark", pivot: [36.5, 36.5], amp: 15, cycles: 3, tone: "none", sfx: "alert", delay: 150}],
};
