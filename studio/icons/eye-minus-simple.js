// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "eye-minus-simple",
  label: "Eye minus simple",
  group: "Find & link",
  story: "Eye blinks, minus slides",
  color: "#0EA5E9",
  accent: "#FF8F4A",
  body: "creature",
  size: 0.5,
  simple: "eye-minus",
  line: `<g data-part="eye"><path class="s n" d="M24.76 32.06 L22.92 32.32 L21.49 32.39 L19.56 32.35 L18.15 32.21 L16.79 31.98 L15.47 31.65 L14.19 31.22 L12.55 30.51 L11.36 29.87 L10.22 29.14 L9.12 28.31 L7.72 27.06 L6.39 25.65 L5.44 24.48 L4.25 22.78 L3.4 21.4 L4.54 19.58 L5.75 17.92 L7.04 16.42 L8.41 15.09 L9.85 13.93 L11.36 12.93 L12.95 12.09 L14.61 11.43 L16.35 10.92 L18.15 10.59 L19.56 10.45 L21.49 10.41 L22.92 10.48 L24.76 10.74 L26.53 11.15 L28.23 11.74 L29.45 12.29 L31.02 13.16 L32.52 14.2 L33.94 15.41 L35.29 16.78 L36.56 18.32 L37.75 20.02 L38.6 21.4 L37.46 23.22 L35.93 25.27 L34.28 27.06 L32.52 28.6 L31.4 29.39 L30.25 30.1 L28.62 30.19 L27.43 30.45 L26.14 31.06 L25.07 31.95 Z"/><path class="s lt" d="M25.84 21.4 A4.84 4.84 0 0 1 21 26.24 A4.84 4.84 0 0 1 16.16 21.4 A4.84 4.84 0 0 1 21 16.56 A4.84 4.84 0 0 1 25.84 21.4 Z"/><path d="M24.76 32.06 L23.15 32.29 L21.73 32.39 L20.03 32.38 L18.38 32.24 L17.02 32.02 L15.47 31.65 L13.98 31.14 L12.55 30.51 L11.36 29.87 L10.03 29.01 L8.76 28.01 L7.55 26.89 L6.39 25.65 L5.29 24.28 L4.25 22.78 L3.4 21.4 L4.54 19.58 L5.75 17.92 L7.04 16.42 L8.41 15.09 L9.85 13.93 L11.36 12.93 L12.95 12.09 L14.4 11.5 L15.91 11.03 L17.24 10.74 L18.85 10.51 L20.27 10.41 L21.97 10.42 L23.38 10.53 L24.76 10.74 L26.31 11.09 L27.6 11.5 L28.85 12 L30.05 12.6 L31.4 13.41 L32.52 14.2 L33.59 15.09 L34.79 16.25 L35.77 17.34 L36.56 18.32 L37.31 19.36 L38.6 21.4 L37.75 22.78 L36.86 24.07 L35.93 25.27 L34.79 26.55 L33.59 27.71 L32.52 28.6 L31.4 29.39 L30.25 30.1"/></g><g data-part="mark"><path class="liq" d="M29.5 36.5 H43.5"/></g>`,
  glyph: `<g data-part="eye"><path class="b" d="M3.4 21.4 c4.22 -7.3 10.12 -11 17.6 -11 S34.38 14.1 38.6 21.4 c-4.22 7.3 -10.12 11 -17.6 11 S7.62 28.7 3.4 21.4 Z"/><path class="ko i" d="M25.84 21.4 A4.84 4.84 0 0 1 21 26.24 A4.84 4.84 0 0 1 16.16 21.4 A4.84 4.84 0 0 1 21 16.56 A4.84 4.84 0 0 1 25.84 21.4 Z"/></g><path class="gap i" d="M29.5 36.5 H43.5"/><g data-part="mark"><path class="i" d="M29.5 36.5 H43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="eye"><path d="M3.4 21.4 c4.22 -7.3 10.12 -11 17.6 -11 S34.38 14.1 38.6 21.4 c-4.22 7.3 -10.12 11 -17.6 11 S7.62 28.7 3.4 21.4 Z" fill="#0EA5E9" stroke="#0EA5E9"/><path d="M25.84 21.4 A4.84 4.84 0 0 1 21 26.24 A4.84 4.84 0 0 1 16.16 21.4 A4.84 4.84 0 0 1 21 16.56 A4.84 4.84 0 0 1 25.84 21.4 Z" fill="none" stroke="#fff"/></g><path d="M29.5 36.5 H43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M29.5 36.5 H43.5" fill="none" stroke="#FF8F4A"/></g></g></svg>`,
  parts: {eye: null, mark: null},
  motion: [{verb: "open", part: "eye", hinge: [21, 21.4], mode: "fold", fold: 0.2, hold: 30, material: "soft"}, {verb: "slide", part: "mark", by: [-4, 0], hold: 90, sfx: "remove", delay: 150}],
};
