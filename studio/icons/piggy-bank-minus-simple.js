// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "piggy-bank-minus-simple",
  label: "Piggy bank minus simple",
  group: "Work & school",
  story: "Pig rattles, minus slides",
  color: "#FF7EB6",
  accent: "#FF8F4A",
  body: "ceramic",
  size: 0.6,
  simple: "piggy-bank-minus",
  line: `<g data-part="base"><path class="s n" d="M23.02 35.15 L20.57 35.21 L18.8 35.12 L18.8 37.24 L13.08 37.24 L13.08 33.28 L11.76 32.5 L10.58 31.62 L9.53 30.66 L8.91 29.96 L8.1 28.85 L7.45 27.66 L6.96 26.4 L6.73 25.51 L6.52 24.12 L6.48 23.16 L6.51 22.27 L6.68 20.99 L7.28 18.99 L7.81 17.88 L8.47 16.84 L9.52 15.57 L11.11 14.19 L12.98 13.05 L15.09 12.18 L16.47 11.79 L17.91 11.51 L19.43 11.34 L21 11.28 L22.48 11.33 L23.89 11.5 L25.22 11.76 L26.9 12.25 L32.44 8.64 L32.44 16.12 L33.48 17.21 L34.34 18.38 L35.03 19.62 L35.52 20.96 L37.72 20.96 L37.72 28.88 L34.82 28.88 L34.28 29.72 L33.76 30.17 L29.6 30.11 L28.33 30.23 L27.11 30.59 L25.98 31.16 L24.58 32.41 L24.22 32.91 L23.64 34 L23.44 34.58 Z"/><path d="M23.02 35.15 L20.52 35.21 L18.8 35.12 L18.8 37.24 L13.08 37.24 L13.08 33.28 L11.97 32.64 L11.15 32.07 L10.21 31.31 L9.53 30.66 L8.76 29.78 L8.23 29.04 L7.76 28.27 L7.36 27.46 L6.96 26.4 L6.68 25.28 L6.52 24.12 L6.48 23.16 L6.53 22.04 L6.69 20.97 L6.94 19.94 L7.3 18.95 L7.74 18.01 L8.27 17.12 L8.89 16.29 L9.58 15.51 L10.36 14.78 L11.21 14.12 L12.32 13.41 L13.31 12.89 L14.81 12.28 L16.42 11.8 L18.13 11.48 L19.93 11.31 L21.78 11.29 L23.52 11.44 L25.15 11.74 L26.9 12.25 L32.44 8.64 L32.44 16.12 L33.48 17.21 L34.34 18.38 L35.03 19.62 L35.52 20.96 L37.72 20.96 L37.72 28.88 L34.82 28.88 L34.14 29.92"/><circle class="pt" cx="27.6" cy="20.52" r="2.4"/><path d="M16.6 18.32 h5.28"/></g><g data-part="mark"><path class="liq" d="M29.5 36.5 H43.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M6.48 23.16 c0 -7.04 6.16 -11.88 14.52 -11.88 c2.2 0 4.14 0.35 5.9 0.97 L32.44 8.64 V16.12 c1.5 1.41 2.55 2.99 3.08 4.84 H37.72 v7.92 h-2.9 a12.32 12.32 0 0 1 -3.7 3.96 v4.4 h-5.72 v-2.38 c-1.41 0.26 -2.82 0.35 -4.4 0.35 c-0.7 0 -1.5 0 -2.2 -0.09 V37.24 H13.08 v-3.96 C8.94 31.08 6.48 27.56 6.48 23.16 Z"/><circle class="ko pt" cx="27.6" cy="20.52" r="2.4"/><path class="ko i" d="M16.6 18.32 h5.28"/></g><path class="gap i" d="M29.5 36.5 H43.5"/><g data-part="mark"><path class="i" d="M29.5 36.5 H43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M6.48 23.16 c0 -7.04 6.16 -11.88 14.52 -11.88 c2.2 0 4.14 0.35 5.9 0.97 L32.44 8.64 V16.12 c1.5 1.41 2.55 2.99 3.08 4.84 H37.72 v7.92 h-2.9 a12.32 12.32 0 0 1 -3.7 3.96 v4.4 h-5.72 v-2.38 c-1.41 0.26 -2.82 0.35 -4.4 0.35 c-0.7 0 -1.5 0 -2.2 -0.09 V37.24 H13.08 v-3.96 C8.94 31.08 6.48 27.56 6.48 23.16 Z" fill="#FF7EB6" stroke="#FF7EB6"/><circle cx="27.6" cy="20.52" r="2.4" fill="#fff"/><path d="M16.6 18.32 h5.28" fill="none" stroke="#fff"/></g><path d="M29.5 36.5 H43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M29.5 36.5 H43.5" fill="none" stroke="#FF8F4A"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 42], amp: 7, cycles: 1, tone: "none", part: "base"}, {verb: "slide", part: "mark", by: [-4, 0], hold: 90, sfx: "remove", delay: 150}],
};
