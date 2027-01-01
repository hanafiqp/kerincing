// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "gauge-check-simple",
  label: "Gauge check simple",
  group: "Chart actions",
  story: "Needle swings, check lands",
  color: "#FF5F57",
  body: "metal",
  size: 0.5,
  simple: "gauge-check",
  line: `<g data-part="base"><path class="liq" d="M7.36 33.72 L6.84 32.87 L6.37 31.98 L5.96 31.07 L5.61 30.14 L5.31 29.18 L5.07 28.21 L4.9 27.23 L4.78 26.24 L4.73 25.24 L4.74 23.99 L4.82 23 L4.97 22.01 L5.17 21.03 L5.43 20.07 L5.76 19.12 L6.13 18.2 L6.57 17.3 L7.19 16.21 L7.74 15.38 L8.35 14.59 L9 13.83 L9.7 13.11 L10.44 12.44 L11.22 11.82 L12.04 11.24 L12.89 10.72 L13.99 10.14 L14.91 9.74 L15.84 9.39 L16.8 9.1 L17.77 8.88 L18.76 8.71 L19.75 8.6 L20.75 8.55 L21.75 8.57 L22.75 8.65 L23.73 8.78 L24.71 8.98 L25.68 9.24 L26.63 9.56 L27.55 9.93 L28.46 10.36 L29.33 10.84 L30.17 11.38 L31.18 12.12 L31.94 12.77 L32.66 13.47 L33.33 14.2 L33.96 14.98 L34.54 15.79 L35.07 16.64 L35.54 17.52 L35.97 18.42 L36.41 19.59 L36.71 20.55 L36.94 21.52 L37.11 22.5 L37.22 23.49 L37.28 24.74 L37.25 25.74 L37.17 26.74 L37.02 27.72 L36.81 28.7 L36.55 29.66"/><path class="liq" d="M21 24.92 L28.48 16.56"/><circle class="pt" cx="21" cy="24.92" r="3.4"/></g><g data-part="mark"><path class="liq" d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  glyph: `<g data-part="base"><path class="i o" d="M7.36 33.72 A16.28 16.28 0 1 1 34.64 33.72"/><path class="i o" d="M21 24.92 L28.48 16.56"/><circle class="pt" cx="21" cy="24.92" r="3.4"/></g><path class="gap i" d="M29.5 37 L34.5 42 L43.5 31.5"/><g data-part="mark"><path class="i o" d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M7.36 33.72 A16.28 16.28 0 1 1 34.64 33.72" fill="none" stroke="#FF5F57" stroke-width="4.8"/><path d="M21 24.92 L28.48 16.56" fill="none" stroke="#FF5F57" stroke-width="4.8"/><circle cx="21" cy="24.92" r="3.4" fill="#FF5F57"/></g><path d="M29.5 37 L34.5 42 L43.5 31.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M29.5 37 L34.5 42 L43.5 31.5" fill="none" stroke="#FF5F57" stroke-width="4.8"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 42], amp: 6, cycles: 1, tone: "none", sfx: "level", part: "base"}, {verb: "pop", part: "mark", scale: 1.35, sfx: "success", delay: 150}],
};
