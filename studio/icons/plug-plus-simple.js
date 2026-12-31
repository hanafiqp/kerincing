// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "plug-plus-simple",
  label: "Plug plus simple",
  group: "Hardware",
  story: "Plug pulls out, plus spins in",
  color: "#FFC233",
  accent: "#5B7CFF",
  body: "rubber",
  size: 0.7,
  simple: "plug-plus",
  line: `<g data-part="base"><path class="s n" d="M30.49 27.22 L28.86 28.52 L26.97 29.52 L24.84 30.21 L22.5 30.58 L19.99 30.61 L17.61 30.31 L15.43 29.68 L14.24 29.16 L13.14 28.52 L11.51 27.22 L10.43 25.97 L9.54 24.55 L8.88 22.95 L8.44 21.19 L8.27 19.76 L8.24 13.04 L33.76 13.04 L33.75 19.27 L33.69 20.25 L33.47 21.64 L33.12 22.95 L32.64 24.17 L32.16 24.88 L32.04 24.93 L31.86 25.22 L31.54 25.46 L31.31 25.9 L30.95 26.31 L30.56 27.12 Z"/><path d="M14.84 4.68 L14.84 12.6 M27.16 4.68 L27.16 12.6 M30.49 27.22 L29.71 27.91 L28.86 28.52 L27.95 29.06 L26.97 29.52 L25.94 29.91 L24.84 30.21 L23.7 30.44 L22.5 30.58 L21.25 30.64 L19.99 30.61 L18.78 30.5 L17.61 30.31 L16.49 30.04 L15.43 29.68 L14.24 29.16 L13.31 28.63 L12.45 28.04 L11.81 27.5 L11.08 26.78 L10.55 26.14 L9.96 25.28 L9.54 24.55 L9.18 23.77 L8.88 22.95 L8.48 21.42 L8.27 19.76 L8.24 13.04 L33.76 13.04 L33.76 19.01 L33.69 20.25 L33.56 21.19 L33.32 22.31 L32.98 23.37 L32.55 24.36 M21 30.64 L21 38.56"/></g><g data-part="mark"><path class="liq" d="M36.5 29.5 V43.5 M29.5 36.5 H43.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M8.24 13.04 H33.76 V18.76 C33.76 26.24 28.48 30.64 21 30.64 C13.52 30.64 8.24 26.24 8.24 18.76 Z"/><path class="i" d="M14.84 4.68 V12.6"/><path class="i" d="M27.16 4.68 V12.6"/><path class="i" d="M21 30.64 V38.56"/></g><path class="gap i" d="M36.5 29.5 V43.5"/><path class="gap i" d="M29.5 36.5 H43.5"/><g data-part="mark"><path class="i" d="M36.5 29.5 V43.5"/><path class="i" d="M29.5 36.5 H43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M8.24 13.04 H33.76 V18.76 C33.76 26.24 28.48 30.64 21 30.64 C13.52 30.64 8.24 26.24 8.24 18.76 Z" fill="#FFC233" stroke="#FFC233"/><path d="M14.84 4.68 V12.6" fill="none" stroke="#FFC233"/><path d="M27.16 4.68 V12.6" fill="none" stroke="#FFC233"/><path d="M21 30.64 V38.56" fill="none" stroke="#FFC233"/></g><path d="M36.5 29.5 V43.5" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 29.5 V43.5" fill="none" stroke="#5B7CFF"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#5B7CFF"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "slide", by: [0, -3.4], hold: 50, material: "switch", part: "base"}, {verb: "spin", part: "mark", pivot: [36.5, 36.5], turns: 1, duration: 520, sfx: "add", delay: 150}],
};
