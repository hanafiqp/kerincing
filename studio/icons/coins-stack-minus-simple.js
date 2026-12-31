// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "coins-stack-minus-simple",
  label: "Coins stack minus simple",
  group: "Work & school",
  story: "Coins clink, minus slides",
  color: "#FFBE2E",
  accent: "#5B7CFF",
  body: "metal",
  size: 0.2,
  simple: "coins-stack-minus",
  line: `<path class="s n" d="M20.74 10.33 A9.5 9.5 0 1 1 32.16 23.11 A17 17 0 0 0 20.74 10.33 Z"/><g data-part="base"><path class="s n" d="M23.45 34.1 L21.97 35.4 L20.27 36.41 L18.9 36.96 L17.95 37.22 L15.99 37.49 L14.02 37.4 L12.1 36.96 L10.29 36.19 L9.03 35.4 L8.26 34.78 L6.9 33.36 L6.06 32.14 L5.59 31.27 L4.9 29.43 L4.54 27.49 L4.51 26.01 L4.6 25.02 L5.04 23.1 L5.81 21.29 L6.32 20.44 L7.22 19.26 L8.64 17.9 L10.29 16.81 L12.1 16.04 L13.54 15.68 L14.51 15.54 L16.49 15.54 L17.46 15.68 L18.9 16.04 L20.71 16.81 L21.97 17.6 L22.74 18.22 L24.1 19.64 L25.19 21.29 L25.96 23.1 L26.32 24.54 L26.46 25.51 L26.46 27.49 L26.32 28.46 L25.96 29.9 L25.19 31.71 L24.88 32.17 L24.58 32.41 L24.51 32.62 L24.22 32.88 L23.8 33.7 Z"/><path d="M23.62 33.92 L22.92 34.62 L21.97 35.4 L21.14 35.94 L20.27 36.41 L19.37 36.8 L18.43 37.1 L17.46 37.32 L16.49 37.46 L15.5 37.5 L14.51 37.46 L13.54 37.32 L12.34 37.04 L11.4 36.71 L10.51 36.3 L9.65 35.81 L8.64 35.1 L7.9 34.45 L7.22 33.74 L6.6 32.97 L6.06 32.14 L5.59 31.27 L5.12 30.13 L4.83 29.19 L4.64 28.22 L4.51 26.99 L4.51 26.01 L4.6 25.02 L4.78 24.05 L5.04 23.1 L5.48 21.95 L5.93 21.07 L6.46 20.24 L7.06 19.45 L7.72 18.72 L8.64 17.9 L9.44 17.32 L10.29 16.81 L11.4 16.29 L12.34 15.96 L13.29 15.72 L14.51 15.54 L15.5 15.5 L16.49 15.54 L17.46 15.68 L18.43 15.9 L19.6 16.29 L20.49 16.7 L21.35 17.19 L22.36 17.9 L23.1 18.55 L23.78 19.26 L24.4 20.03 L24.94 20.86 L25.41 21.73 L25.8 22.63 L26.1 23.57 L26.32 24.54 L26.46 25.51 L26.5 26.5 L26.43 27.73 L26.28 28.71 L25.96 29.9 L25.61 30.82 L25.19 31.71"/><path d="M20.74 10.33 A9.5 9.5 0 1 1 32.16 23.11"/></g><g data-part="mark"><path class="liq" d="M29.5 36.5 H43.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M26.5 26.5 A11 11 0 0 1 15.5 37.5 A11 11 0 0 1 4.5 26.5 A11 11 0 0 1 15.5 15.5 A11 11 0 0 1 26.5 26.5 Z"/><path class="b" d="M20.74 10.33 A9.5 9.5 0 1 1 32.16 23.11 A17 17 0 0 0 20.74 10.33 Z"/><path class="ko i" d="M20.74 10.33 A9.5 9.5 0 1 1 32.16 23.11"/></g><path class="gap i" d="M29.5 36.5 H43.5"/><g data-part="mark"><path class="i" d="M29.5 36.5 H43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M26.5 26.5 A11 11 0 0 1 15.5 37.5 A11 11 0 0 1 4.5 26.5 A11 11 0 0 1 15.5 15.5 A11 11 0 0 1 26.5 26.5 Z" fill="#FFBE2E" stroke="#FFBE2E"/><path d="M20.74 10.33 A9.5 9.5 0 1 1 32.16 23.11 A17 17 0 0 0 20.74 10.33 Z" fill="#FFBE2E" stroke="#FFBE2E"/><path d="M20.74 10.33 A9.5 9.5 0 1 1 32.16 23.11" fill="none" stroke="#fff"/></g><path d="M29.5 36.5 H43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M29.5 36.5 H43.5" fill="none" stroke="#5B7CFF"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "slide", by: [0, -2], hold: 50, sfx: "jingle", part: "base"}, {verb: "slide", part: "mark", by: [-4, 0], hold: 90, sfx: "remove", delay: 150}],
};
