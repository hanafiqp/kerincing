// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "towel-stack-minus-simple",
  label: "Towel stack minus simple",
  group: "Laundry & cleaning actions",
  story: "Towels settle, minus slides",
  color: "#F06595",
  accent: "#FF8F4A",
  body: "cloth",
  size: 0.6,
  simple: "towel-stack-minus",
  line: `<g data-part="base"><path class="s n" d="M22.74 36.36 L10.82 36.34 L9.83 36.21 L8.87 35.95 L7.51 35.32 L6.3 34.43 L5.3 33.32 L4.53 32.03 L4.18 31.1 L3.88 29.63 L3.88 28.13 L4.18 26.66 L4.76 25.29 L5.61 24.05 L6.3 23.33 L7.09 22.71 L7.95 22.2 L8.87 21.81 L10.32 21.47 L11.32 21.4 L30.68 21.4 L31.68 21.47 L32.66 21.67 L34.05 22.2 L35.32 23.01 L36.06 23.68 L36.7 24.44 L37.24 25.29 L37.66 26.19 L37.96 27.15 L38.12 28.13 L38.12 29.63 L37.52 30.18 L36.61 30.1 L34.25 30.19 L29.33 30.12 L28.33 30.22 L27.41 30.49 L26.48 30.87 L24.93 32.03 L23.83 33.6 L23.46 34.48 L23.24 35.41 Z"/><path class="s" d="M11.32 21.4 A7.48 7.48 0 0 1 11.32 6.44 H30.68 A7.48 7.48 0 0 1 30.68 21.4 Z"/><path d="M30.68 21.4 L31.43 21.44 L32.17 21.55 L32.9 21.74 L33.83 22.09 L34.49 22.44 L35.12 22.86 L35.7 23.33 L36.23 23.86 L36.7 24.44 L37.12 25.07 L37.57 25.96 L37.82 26.66 L38.01 27.39 L38.14 28.38 L38.16 29.13 L38.09 29.88 M22.99 36.36 L11.32 36.36 L10.08 36.26 L9.34 36.09 L8.63 35.86 L7.51 35.32 L6.49 34.59 L5.94 34.08 L5.45 33.52 L4.88 32.69 L4.43 31.8 L4.11 30.86 L3.88 29.63 L3.84 28.63 L3.94 27.64 L4.18 26.66 L4.53 25.73 L5.02 24.86 L5.61 24.05 L6.3 23.33 L7.3 22.58 L8.17 22.09 L9.1 21.74 L10.32 21.47 L11.32 21.4 M15.72 28.88 L37.72 28.88"/><path d="M15.72 13.92 H37.72"/></g><g data-part="mark"><path class="liq" d="M29.5 36.5 H43.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M30.68 21.4 A7.48 7.48 0 0 1 30.68 36.36 H11.32 A7.48 7.48 0 0 1 11.32 21.4"/><path class="b" d="M11.32 21.4 A7.48 7.48 0 0 1 11.32 6.44 H30.68 A7.48 7.48 0 0 1 30.68 21.4 Z"/><path class="ko i" d="M15.72 28.88 H37.72"/><path class="ko i" d="M15.72 13.92 H37.72"/></g><path class="gap i" d="M29.5 36.5 H43.5"/><g data-part="mark"><path class="i" d="M29.5 36.5 H43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M30.68 21.4 A7.48 7.48 0 0 1 30.68 36.36 H11.32 A7.48 7.48 0 0 1 11.32 21.4" fill="#F06595" stroke="#F06595"/><path d="M11.32 21.4 A7.48 7.48 0 0 1 11.32 6.44 H30.68 A7.48 7.48 0 0 1 30.68 21.4 Z" fill="#F06595" stroke="#F06595"/><path d="M15.72 28.88 H37.72" fill="none" stroke="#fff"/><path d="M15.72 13.92 H37.72" fill="none" stroke="#fff"/></g><path d="M29.5 36.5 H43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M29.5 36.5 H43.5" fill="none" stroke="#FF8F4A"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "slide", by: [0, 2], hold: 50, sfx: "flap", part: "base"}, {verb: "slide", part: "mark", by: [-4, 0], hold: 90, sfx: "remove", delay: 150}],
};
