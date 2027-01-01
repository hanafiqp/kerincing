// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "iron-clock-simple",
  label: "Iron clock simple",
  group: "Laundry & cleaning actions",
  story: "Iron glides, hands tick",
  color: "#3BA4F5",
  accent: "#B98CFF",
  body: "metal",
  size: 0.6,
  simple: "iron-clock",
  line: `<g data-part="base"><path class="s n" d="M19.25 34.16 L4.28 34.16 L4.48 32.17 L5 29.88 L5.61 28.19 L6.63 26.29 L7.36 25.25 L8.17 24.3 L9.07 23.44 L10.38 22.41 L11.45 21.75 L12.59 21.17 L13.79 20.68 L15.48 20.17 L17.74 19.77 L19.63 19.65 L33.32 19.64 L29.98 20.55 L28.39 21.2 L26.16 22.51 L24.19 24.18 L22.52 26.15 L21.21 28.38 L20.29 30.79 L19.79 33.33 Z"/><path d="M19.5 34.16 L4.28 34.16 L4.41 32.64 L4.65 31.2 L5.01 29.84 L5.46 28.56 L6.02 27.35 L6.67 26.23 L7.41 25.19 L8.23 24.23 L8.99 23.5 L9.96 22.71 L10.83 22.11 L11.94 21.48 L12.92 21.02 L14.15 20.56 L15.44 20.18 L16.56 19.95 L18.18 19.73 L19.63 19.65 L33.32 19.64 M33.32 19.64 L31.56 12.07 L31.41 11.61 L31.22 11.18 L30.82 10.58 L30.33 10.06 L29.75 9.64 L28.87 9.25 L27.93 9.09 L14.84 9.08"/></g><g data-part="mark"><path class="s ac" d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z"/><g data-part="hands"><path d="M35 30.8 V35.4 L38 37.4"/></g></g>`,
  glyph: `<g data-part="base"><path class="b" d="M4.28 34.16 C4.72 24.92 11.32 19.64 20.12 19.64 H33.32 L37.72 34.16 Z"/><path class="i" d="M33.32 19.64 L31.56 12.07 A3.96 3.96 0 0 0 27.69 9.08 H14.84"/><circle class="ko pt" cx="24.08" cy="26.86" r="2.4"/></g><path class="gap b" d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z"/><path class="gap i" d="M35 30.8 V35.4 L38 37.4"/><g data-part="mark"><path class="i" d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z"/><g data-part="hands"><path class="i" d="M35 30.8 V35.4 L38 37.4"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M4.28 34.16 C4.72 24.92 11.32 19.64 20.12 19.64 H33.32 L37.72 34.16 Z" fill="#3BA4F5" stroke="#3BA4F5"/><path d="M33.32 19.64 L31.56 12.07 A3.96 3.96 0 0 0 27.69 9.08 H14.84" fill="none" stroke="#3BA4F5"/><circle cx="24.08" cy="26.86" r="2.4" fill="#fff"/></g><path d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M35 30.8 V35.4 L38 37.4" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z" fill="none" stroke="#B98CFF"/><g data-part="hands"><path d="M35 30.8 V35.4 L38 37.4" fill="none" stroke="#B98CFF"/></g></g></g></svg>`,
  parts: {base: null, mark: null, hands: "mark"},
  motion: [{verb: "slide", by: [-3, 0], hold: 50, part: "base", sfx: "steam"}, {verb: "spin", part: "hands", pivot: [36.5, 36.5], style: "tick", step: 90, steps: 4, delay: 50}],
};
