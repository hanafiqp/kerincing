// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "iron-check-simple",
  label: "Iron check simple",
  group: "Laundry & cleaning actions",
  story: "Iron glides, check lands",
  color: "#3BA4F5",
  accent: "#2FC274",
  body: "metal",
  size: 0.6,
  simple: "iron-check",
  line: `<g data-part="base"><path class="s n" d="M23.75 34.16 L4.28 34.16 L4.56 31.7 L5.13 29.44 L5.99 27.4 L6.63 26.29 L7.36 25.25 L8.17 24.3 L9.07 23.44 L10.04 22.65 L11.08 21.96 L12.2 21.35 L13.38 20.83 L14.62 20.41 L15.92 20.07 L17.74 19.77 L19.63 19.65 L33.32 19.64 L36.3 29.48 L35.99 30.47 L34.54 32.15 L34.2 32.65 L33.5 32.02 L32.79 31.54 L31.32 30.92 L30.53 30.7 L28.98 30.62 L27.53 30.92 L26.24 31.55 L25.61 31.95 L24.59 32.96 L24.21 33.56 Z"/><path d="M23.75 34.16 L4.28 34.16 L4.38 32.89 L4.56 31.67 L4.82 30.51 L5.15 29.4 L5.55 28.35 L6.02 27.35 L6.55 26.41 L7.15 25.53 L7.81 24.7 L8.53 23.94 L9.3 23.23 L10.13 22.58 L11.01 22 L11.94 21.48 L12.92 21.02 L14.15 20.56 L15.44 20.18 L16.56 19.95 L17.95 19.75 L19.14 19.66 L33.32 19.64 L36.42 29.88 M33.32 19.64 L31.56 12.07 L31.41 11.61 L31.22 11.18 L30.82 10.58 L30.33 10.06 L29.75 9.64 L28.87 9.25 L27.93 9.09 L14.84 9.08"/><circle class="pt" cx="24.08" cy="26.86" r="2.4"/></g><g data-part="mark"><path class="liq" d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M4.28 34.16 C4.72 24.92 11.32 19.64 20.12 19.64 H33.32 L37.72 34.16 Z"/><path class="i" d="M33.32 19.64 L31.56 12.07 A3.96 3.96 0 0 0 27.69 9.08 H14.84"/><circle class="ko pt" cx="24.08" cy="26.86" r="2.4"/></g><path class="gap i" d="M29.5 37 L34.5 42 L43.5 31.5"/><g data-part="mark"><path class="i" d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M4.28 34.16 C4.72 24.92 11.32 19.64 20.12 19.64 H33.32 L37.72 34.16 Z" fill="#3BA4F5" stroke="#3BA4F5"/><path d="M33.32 19.64 L31.56 12.07 A3.96 3.96 0 0 0 27.69 9.08 H14.84" fill="none" stroke="#3BA4F5"/><circle cx="24.08" cy="26.86" r="2.4" fill="#fff"/></g><path d="M29.5 37 L34.5 42 L43.5 31.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M29.5 37 L34.5 42 L43.5 31.5" fill="none" stroke="#2FC274"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "slide", by: [-3, 0], hold: 50, part: "base"}, {verb: "pop", part: "mark", scale: 1.35, sfx: "success", delay: 150}],
};
