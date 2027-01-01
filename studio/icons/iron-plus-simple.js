// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "iron-plus-simple",
  label: "Iron plus simple",
  group: "Laundry & cleaning actions",
  story: "Iron glides, plus spins in",
  color: "#3BA4F5",
  accent: "#FFC83D",
  body: "metal",
  size: 0.6,
  simple: "iron-plus",
  line: `<g data-part="base"><path class="s n" d="M23.25 34.16 L4.28 34.16 L4.41 32.66 L4.65 31.23 L5 29.88 L5.61 28.19 L6.19 27.02 L6.86 25.93 L7.62 24.93 L8.76 23.71 L10.38 22.41 L12.2 21.35 L13.38 20.83 L14.62 20.41 L16.82 19.9 L19.63 19.65 L33.32 19.64 L34.46 23.39 L32.7 24.38 L31.72 25.28 L31.3 25.8 L30.63 26.96 L30.26 28.31 L30.16 29.7 L29.97 30.16 L28.59 30.22 L27.88 30.33 L26.62 30.81 L25.47 31.53 L24.55 32.49 L23.83 33.61 Z"/><path d="M23.5 34.16 L4.28 34.16 L4.41 32.64 L4.65 31.2 L5.01 29.84 L5.46 28.56 L6.02 27.35 L6.67 26.23 L7.41 25.19 L8.38 24.08 L9.3 23.23 L10.48 22.34 L11.75 21.58 L13.12 20.94 L14.58 20.42 L16.11 20.03 L17.71 19.78 L19.39 19.65 L33.32 19.64 L34.4 23.21 M33.32 19.64 L31.56 12.07 L31.41 11.61 L31.22 11.18 L30.82 10.58 L30.33 10.06 L29.75 9.64 L28.87 9.25 L27.93 9.09 L14.84 9.08"/><circle class="pt" cx="24.08" cy="26.86" r="2.4"/></g><g data-part="mark"><path class="liq" d="M36.5 29.5 V43.5 M29.5 36.5 H43.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M4.28 34.16 C4.72 24.92 11.32 19.64 20.12 19.64 H33.32 L37.72 34.16 Z"/><path class="i" d="M33.32 19.64 L31.56 12.07 A3.96 3.96 0 0 0 27.69 9.08 H14.84"/><circle class="ko pt" cx="24.08" cy="26.86" r="2.4"/></g><path class="gap i" d="M36.5 29.5 V43.5"/><path class="gap i" d="M29.5 36.5 H43.5"/><g data-part="mark"><path class="i" d="M36.5 29.5 V43.5"/><path class="i" d="M29.5 36.5 H43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M4.28 34.16 C4.72 24.92 11.32 19.64 20.12 19.64 H33.32 L37.72 34.16 Z" fill="#3BA4F5" stroke="#3BA4F5"/><path d="M33.32 19.64 L31.56 12.07 A3.96 3.96 0 0 0 27.69 9.08 H14.84" fill="none" stroke="#3BA4F5"/><circle cx="24.08" cy="26.86" r="2.4" fill="#fff"/></g><path d="M36.5 29.5 V43.5" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 29.5 V43.5" fill="none" stroke="#FFC83D"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#FFC83D"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "slide", by: [-3, 0], hold: 50, part: "base"}, {verb: "spin", part: "mark", pivot: [36.5, 36.5], turns: 1, duration: 520, sfx: "add", delay: 150}],
};
