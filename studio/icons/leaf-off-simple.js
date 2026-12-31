// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "leaf-off-simple",
  label: "Leaf off simple",
  group: "Everyday actions",
  story: "Leaf sways, line strikes it out",
  color: "#6CC24A",
  accent: "#FF5263",
  body: "plant",
  size: 0.2,
  simple: "leaf-off",
  line: `<g data-part="base"><path class="s" d="M28.35 37.52 L27.3 37.86 L26.21 38.12 L25.08 38.32 L23.92 38.45 L22.73 38.51 L21.5 38.5 L19.42 38.27 L18.44 38.08 L17.29 37.77 L16.42 37.46 L15.39 37.02 L14.63 36.61 L13.74 36.04 L13.09 35.53 L12.34 34.85 L11.8 34.26 L11.19 33.48 L10.77 32.82 L10.31 31.95 L9.94 31.03 L9.66 30.08 L9.46 29.08 L9.36 28.26 L9.32 27.21 L9.35 26.35 L9.47 25.25 L9.64 24.36 L9.86 23.46 L10.2 22.41 L10.57 21.44 L11.08 20.32"/><path class="s" d="M20.22 11.14 L22.24 10.11 L24.61 9.12 L27.13 8.26 L29.8 7.53 L32.6 6.95 L35.53 6.5 L38.57 6.19 L42 6 L42.01 9.47 L41.87 12.76 L41.58 15.87 L41.14 18.8 L40.56 21.54 L39.84 24.09 L38.97 26.45 L38.44 27.65 L37.88 28.8"/><path d="M5.5 43 L6.78 40.91 L8.15 38.86 L9.61 36.84 L11.17 34.86 L12.84 32.9 L14.44 31.14 L16.31 29.22 L18.11 27.5"/></g><g data-part="mark"><path class="liq" d="M6.5 6.5 L41.5 41.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M42 6 C42.5 27 35 39 21.5 38.5 C12 38 7.5 31 10 23 C13.5 12 26 6.5 42 6 Z"/><path class="i" d="M5.5 43 L7.13 40.37 L8.65 38.16 L10.27 35.99 L12.01 33.85"/><path class="ko i" d="M12.01 33.85 L13.87 31.74 L15.52 30.01 L17.27 28.29 L19.11 26.58 L21.46 24.55 L23.53 22.86 L25.71 21.18 L28 19.5"/></g><path class="gap i" d="M6.5 6.5 L41.5 41.5"/><g data-part="mark"><path class="i" d="M6.5 6.5 L41.5 41.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M42 6 C42.5 27 35 39 21.5 38.5 C12 38 7.5 31 10 23 C13.5 12 26 6.5 42 6 Z" fill="#6CC24A" stroke="#6CC24A"/><path d="M5.5 43 L7.13 40.37 L8.65 38.16 L10.27 35.99 L12.01 33.85" fill="none" stroke="#6CC24A"/><path d="M12.01 33.85 L13.87 31.74 L15.52 30.01 L17.27 28.29 L19.11 26.58 L21.46 24.55 L23.53 22.86 L25.71 21.18 L28 19.5" fill="none" stroke="#fff"/></g><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 42], amp: 8, cycles: 1, tone: "none", sfx: "rustle", part: "base"}, {verb: "pop", part: "mark", scale: 1.1, origin: "0% 0%", sfx: "off", delay: 150}],
};
