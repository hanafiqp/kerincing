// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "leaf-plus-simple",
  label: "Leaf plus simple",
  group: "Everyday actions",
  story: "Leaf sways, plus spins in",
  color: "#6CC24A",
  accent: "#5B7CFF",
  body: "plant",
  size: 0.2,
  simple: "leaf-plus",
  line: `<g data-part="base"><path class="s" d="M23.64 33.66 L22.54 33.91 L21.4 34.07 L20.22 34.16 L19.01 34.17 L18 34.1 L16.99 33.97 L16.02 33.77 L14.88 33.45 L14.03 33.13 L13.05 32.66 L12.32 32.23 L11.48 31.62 L10.88 31.09 L10.2 30.36 L9.61 29.57 L9.12 28.73 L8.72 27.84 L8.41 26.9 L8.21 25.91 L8.11 25.1 L8.08 24.05 L8.13 23.19 L8.29 22.09 L8.49 21.2 L8.81 20.12 L9.18 19.16 L9.6 18.23 L10.17 17.16 L10.71 16.3 L11.41 15.32 L12.19 14.39 L13.04 13.5 L13.96 12.66 L14.93 11.87 L15.97 11.13 L17.27 10.32 L18.43 9.68 L19.87 8.99 L21.16 8.45 L22.73 7.88 L24.12 7.44 L25.81 6.98 L27.57 6.59 L29.38 6.26 L32.88 5.81 L34.84 5.65 L36.84 5.56 L36.86 8.09 L36.78 10.51 L36.62 12.82 L36.33 15.3 L35.98 17.38 L35.48 19.59 L34.95 21.44 L34.25 23.37"/><path d="M4.72 38.12 L6.5 35.28 L8.47 32.52 L10.65 29.83 L12.89 27.36 L15.51 24.76 L18.2 22.36 L21.33 19.81 L24.52 17.44"/></g><g data-part="mark"><path class="liq" d="M36.5 29.5 V43.5 M29.5 36.5 H43.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M36.84 5.56 C37.28 24.04 30.68 34.6 18.8 34.16 C10.44 33.72 6.48 27.56 8.68 20.52 C11.76 10.84 22.76 6 36.84 5.56 Z"/><path class="i" d="M4.72 38.12 L6.12 35.86 L7.37 34.02 L8.99 31.85 L10.44 30.07"/><path class="ko i" d="M10.44 30.07 L11.99 28.32 L13.64 26.59 L15.4 24.87 L16.89 23.51 L18.85 21.81 L20.5 20.46 L22.68 18.78 L24.52 17.44"/></g><path class="gap i" d="M36.5 29.5 V43.5"/><path class="gap i" d="M29.5 36.5 H43.5"/><g data-part="mark"><path class="i" d="M36.5 29.5 V43.5"/><path class="i" d="M29.5 36.5 H43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M36.84 5.56 C37.28 24.04 30.68 34.6 18.8 34.16 C10.44 33.72 6.48 27.56 8.68 20.52 C11.76 10.84 22.76 6 36.84 5.56 Z" fill="#6CC24A" stroke="#6CC24A"/><path d="M4.72 38.12 L6.12 35.86 L7.37 34.02 L8.99 31.85 L10.44 30.07" fill="none" stroke="#6CC24A"/><path d="M10.44 30.07 L11.99 28.32 L13.64 26.59 L15.4 24.87 L16.89 23.51 L18.85 21.81 L20.5 20.46 L22.68 18.78 L24.52 17.44" fill="none" stroke="#fff"/></g><path d="M36.5 29.5 V43.5" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 29.5 V43.5" fill="none" stroke="#5B7CFF"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#5B7CFF"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 42], amp: 8, cycles: 1, tone: "none", sfx: "rustle", part: "base"}, {verb: "spin", part: "mark", pivot: [36.5, 36.5], turns: 1, duration: 520, sfx: "add", delay: 150}],
};
