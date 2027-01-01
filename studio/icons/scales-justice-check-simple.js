// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "scales-justice-check-simple",
  label: "Scales of justice check simple",
  group: "Money states",
  story: "Scales settle, check lands",
  color: "#FFBE2E",
  accent: "#2FC274",
  body: "metal",
  size: 1.2,
  simple: "scales-justice-check",
  line: `<g data-part="base"><path class="s" d="M9.12 11.28 L3.84 24.92 C3.84 33.28 14.4 33.28 14.4 24.92 Z"/><path class="s n" d="M32.16 31.14 L33.31 31.17 L34.44 30.94 L35.51 30.44 L36.23 29.89 L37.06 28.93 L37.55 28.04 L38 26.61 L38.15 25.37 L38.16 24.92 L32.88 11.28 L27.6 24.92 L27.64 25.8 L27.85 26.99 L28.21 28.04 L28.7 28.93 L29.3 29.68 L30 30.28 L30.77 30.72 L31.9 31.09 Z"/><path d="M21 5.12 L21 37.24 M13.08 37.24 L22.98 37.24"/><path d="M9.12 11.28 H32.88"/><path d="M3.84 24.92 H14.4"/><path d="M32.02 31.12 L32.59 31.18 L33.17 31.18 L33.74 31.12 L34.3 30.98 L34.85 30.78 L35.38 30.52 L35.88 30.19 L36.35 29.79 L37.06 28.93 L37.4 28.35 L37.62 27.87 L37.86 27.18 L38 26.61 L38.15 25.37 L38.16 24.92 L32.88 11.28 L27.6 24.92 L27.64 25.8 L27.8 26.8 L28.07 27.71 L28.44 28.5 L28.89 29.2 L29.41 29.79 L30 30.28 L30.77 30.72 M27.6 24.92 L38.16 24.92"/></g><g data-part="mark"><path class="liq" d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M9.12 11.28 L3.84 24.92 C3.84 33.28 14.4 33.28 14.4 24.92 Z"/><path class="b" d="M32.88 11.28 L27.6 24.92 C27.6 33.28 38.16 33.28 38.16 24.92 Z"/><path class="i" d="M21 5.12 V37.24"/><path class="i" d="M13.08 37.24 H28.92"/><path class="i" d="M9.12 11.28 H32.88"/><path class="ko i" d="M3.84 24.92 H14.4"/><path class="ko i" d="M27.6 24.92 H38.16"/></g><path class="gap i" d="M29.5 37 L34.5 42 L43.5 31.5"/><g data-part="mark"><path class="i" d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M9.12 11.28 L3.84 24.92 C3.84 33.28 14.4 33.28 14.4 24.92 Z" fill="#FFBE2E" stroke="#FFBE2E"/><path d="M32.88 11.28 L27.6 24.92 C27.6 33.28 38.16 33.28 38.16 24.92 Z" fill="#FFBE2E" stroke="#FFBE2E"/><path d="M21 5.12 V37.24" fill="none" stroke="#FFBE2E"/><path d="M13.08 37.24 H28.92" fill="none" stroke="#FFBE2E"/><path d="M9.12 11.28 H32.88" fill="none" stroke="#FFBE2E"/><path d="M3.84 24.92 H14.4" fill="none" stroke="#fff"/><path d="M27.6 24.92 H38.16" fill="none" stroke="#fff"/></g><path d="M29.5 37 L34.5 42 L43.5 31.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M29.5 37 L34.5 42 L43.5 31.5" fill="none" stroke="#2FC274"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 42], amp: 5, cycles: 1, tone: "none", sfx: "clink", part: "base"}, {verb: "pop", part: "mark", scale: 1.35, sfx: "success", delay: 150}],
};
