// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "bus-check-simple",
  label: "Bus check simple",
  group: "Travel actions",
  story: "Bus stops, check lands",
  color: "#8B5CF6",
  accent: "#2FC274",
  body: "metal",
  size: 3.4,
  simple: "bus-check",
  line: `<g data-part="base"><path class="s n" d="M24.42 32.84 L12.2 32.84 L11.24 32.76 L10.3 32.54 L8.98 31.93 L7.84 31.04 L6.95 29.9 L6.34 28.58 L6.06 27.16 L6.04 12.6 L6.12 11.64 L6.34 10.7 L6.71 9.8 L7.52 8.6 L8.58 7.62 L9.84 6.91 L10.76 6.61 L12.2 6.44 L30.28 6.46 L31.7 6.74 L33.02 7.35 L34.16 8.24 L35.05 9.38 L35.49 10.24 L35.79 11.16 L35.96 12.6 L35.96 26.68 L35.79 28.12 L35.49 29.04 L34.78 30.3 L34.16 31.04 L33.42 31.66 L32.99 31.64 L32.22 31.21 L31.01 30.79 L29.39 30.6 L27.82 30.83 L27.07 31.08 L25.76 31.86 L25.13 32.34 L24.91 32.63 Z"/><path d="M24.59 32.84 L12.2 32.84 L10.97 32.72 L10.25 32.52 L9.56 32.25 L8.5 31.6 L7.93 31.12 L7.43 30.58 L6.99 29.97 L6.63 29.32 L6.22 28.15 L6.04 26.93 L6.04 12.6 L6.16 11.37 L6.44 10.42 L6.87 9.52 L7.28 8.9 L7.93 8.16 L8.7 7.53 L9.56 7.03 L10.49 6.68 L11.46 6.48 L12.2 6.44 L30.3 6.46 L31.51 6.68 L32.44 7.03 L33.5 7.68 L34.41 8.52 L35.01 9.31 L35.47 10.19 L35.78 11.13 L35.94 12.1 L35.96 26.93 L35.88 27.67 L35.72 28.39 L35.25 29.54 L34.87 30.18 L34.41 30.76 L33.88 31.29 L33.3 31.75"/><circle class="pt" cx="13.08" cy="26.94" r="2.4"/><circle class="pt" cx="28.92" cy="26.94" r="2.4"/><path d="M6.04 20.96 h29.92"/><path d="M12.2 33.72 L12.2 37.24"/></g><g data-part="mark"><path class="liq" d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M12.2 6.44 H29.8 A6.16 6.16 0 0 1 35.96 12.6 V26.68 A6.16 6.16 0 0 1 29.8 32.84 H12.2 A6.16 6.16 0 0 1 6.04 26.68 V12.6 A6.16 6.16 0 0 1 12.2 6.44 Z"/><path class="i" d="M12.2 33.72 v3.52"/><path class="i" d="M29.8 33.72 v3.52"/><circle class="ko pt" cx="13.08" cy="26.94" r="2.4"/><circle class="ko pt" cx="28.92" cy="26.94" r="2.4"/><path class="ko i" d="M6.04 20.96 h29.92"/></g><path class="gap i" d="M29.5 37 L34.5 42 L43.5 31.5"/><g data-part="mark"><path class="i" d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M12.2 6.44 H29.8 A6.16 6.16 0 0 1 35.96 12.6 V26.68 A6.16 6.16 0 0 1 29.8 32.84 H12.2 A6.16 6.16 0 0 1 6.04 26.68 V12.6 A6.16 6.16 0 0 1 12.2 6.44 Z" fill="#8B5CF6" stroke="#8B5CF6"/><path d="M12.2 33.72 v3.52" fill="none" stroke="#8B5CF6"/><path d="M29.8 33.72 v3.52" fill="none" stroke="#8B5CF6"/><circle cx="13.08" cy="26.94" r="2.4" fill="#fff"/><circle cx="28.92" cy="26.94" r="2.4" fill="#fff"/><path d="M6.04 20.96 h29.92" fill="none" stroke="#fff"/></g><path d="M29.5 37 L34.5 42 L43.5 31.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M29.5 37 L34.5 42 L43.5 31.5" fill="none" stroke="#2FC274"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "slide", by: [0, -1.6], hold: 50, sfx: "horn", part: "base"}, {verb: "pop", part: "mark", scale: 1.35, sfx: "success", delay: 150}],
};
