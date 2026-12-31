// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "mic-bolt-simple",
  label: "Mic bolt simple",
  group: "Sound actions",
  story: "Mic drops, bolt zaps",
  color: "#6E7BFF",
  accent: "#FFC83D",
  body: "metal",
  size: 0.8,
  simple: "mic-bolt",
  line: `<g data-part="head"><path class="s" d="M19 5.02 H19 A6.44 6.44 0 0 1 25.44 11.46 V20.66 A6.44 6.44 0 0 1 19 27.1 H19 A6.44 6.44 0 0 1 12.56 20.66 V11.46 A6.44 6.44 0 0 1 19 5.02 Z"/><path d="M5.2 20.66 L5.31 22.4 L5.47 23.38 L5.7 24.35 L6 25.3 L6.37 26.23 L6.81 27.12 L7.31 27.99 L7.86 28.81 L8.48 29.59 L9.69 30.85 L10.45 31.49 L11.26 32.08 L12.1 32.61 L12.98 33.08 L14.59 33.74 L15.55 34.02 L16.52 34.24 L17.51 34.38 L18.5 34.45 L19.5 34.45 L20.49 34.38 L21.48 34.24 L22.45 34.02 L23.41 33.74 L24.34 33.39 L25.24 32.97 L26.11 32.48 L26.95 31.94 L27.74 31.34 M31.19 27.12 L31.91 25.54 L32.42 23.87 L32.72 22.15 L32.8 20.66 M19 34.46 L19 39.98"/></g><g data-part="mark"><path class="liq" d="M38.8 28 L31.6 36.8 H41.4 L34.2 45.2"/></g>`,
  glyph: `<g data-part="head"><path class="b" d="M19 5.02 H19 A6.44 6.44 0 0 1 25.44 11.46 V20.66 A6.44 6.44 0 0 1 19 27.1 H19 A6.44 6.44 0 0 1 12.56 20.66 V11.46 A6.44 6.44 0 0 1 19 5.02 Z"/><path class="i" d="M5.2 20.66 A13.8 13.8 0 0 0 32.8 20.66"/><path class="i" d="M19 34.46 V39.98"/></g><path class="gap i" d="M38.8 28 L31.6 36.8 H41.4 L34.2 45.2"/><g data-part="mark"><path class="i" d="M38.8 28 L31.6 36.8 H41.4 L34.2 45.2"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="head"><path d="M19 5.02 H19 A6.44 6.44 0 0 1 25.44 11.46 V20.66 A6.44 6.44 0 0 1 19 27.1 H19 A6.44 6.44 0 0 1 12.56 20.66 V11.46 A6.44 6.44 0 0 1 19 5.02 Z" fill="#6E7BFF" stroke="#6E7BFF"/><path d="M5.2 20.66 A13.8 13.8 0 0 0 32.8 20.66" fill="none" stroke="#6E7BFF"/><path d="M19 34.46 V39.98" fill="none" stroke="#6E7BFF"/></g><path d="M38.8 28 L31.6 36.8 H41.4 L34.2 45.2" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M38.8 28 L31.6 36.8 H41.4 L34.2 45.2" fill="none" stroke="#FFC83D"/></g></g></svg>`,
  parts: {head: null, mark: null},
  motion: [{verb: "press", part: "head", depth: 2, sfx: "click"}, {verb: "pop", part: "mark", scale: 1.35, sfx: "zap", delay: 150}],
};
