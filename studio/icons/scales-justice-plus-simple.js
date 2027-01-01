// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "scales-justice-plus-simple",
  label: "Scales of justice plus simple",
  group: "Money states",
  story: "Scales settle, plus spins in",
  color: "#FFBE2E",
  accent: "#5B7CFF",
  body: "metal",
  size: 1.2,
  simple: "scales-justice-plus",
  line: `<g data-part="base"><path class="s" d="M9.12 11.28 L3.84 24.92 C3.84 33.28 14.4 33.28 14.4 24.92 Z"/><path class="s n" d="M37.46 23.1 L32.88 11.28 L27.6 24.92 L27.69 26.21 L27.95 27.36 L28.36 28.35 L29.09 29.45 L29.76 30.09 L30.13 30 L30.15 29.04 L30.28 28.04 L30.57 27.12 L31.01 26.28 L31.85 25.11 L32.94 24.2 L34.65 23.43 L35.1 23.27 L36.98 23.21 Z"/><path d="M21 5.12 L21 37.24 M13.08 37.24 L22.98 37.24"/><path d="M9.12 11.28 H32.88"/><path d="M3.84 24.92 H14.4"/><path d="M37.44 23.07 L32.88 11.28 L27.6 24.92 L27.62 25.59 L27.72 26.41 L27.9 27.18 L28.14 27.87 L28.44 28.5 L28.79 29.07 L29.2 29.56 L29.76 30.09 M27.6 24.92 L32.02 24.92"/></g><g data-part="mark"><path class="liq" d="M36.5 29.5 V43.5 M29.5 36.5 H43.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M9.12 11.28 L3.84 24.92 C3.84 33.28 14.4 33.28 14.4 24.92 Z"/><path class="b" d="M32.88 11.28 L27.6 24.92 C27.6 33.28 38.16 33.28 38.16 24.92 Z"/><path class="i" d="M21 5.12 V37.24"/><path class="i" d="M13.08 37.24 H28.92"/><path class="i" d="M9.12 11.28 H32.88"/><path class="ko i" d="M3.84 24.92 H14.4"/><path class="ko i" d="M27.6 24.92 H38.16"/></g><path class="gap i" d="M36.5 29.5 V43.5"/><path class="gap i" d="M29.5 36.5 H43.5"/><g data-part="mark"><path class="i" d="M36.5 29.5 V43.5"/><path class="i" d="M29.5 36.5 H43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M9.12 11.28 L3.84 24.92 C3.84 33.28 14.4 33.28 14.4 24.92 Z" fill="#FFBE2E" stroke="#FFBE2E"/><path d="M32.88 11.28 L27.6 24.92 C27.6 33.28 38.16 33.28 38.16 24.92 Z" fill="#FFBE2E" stroke="#FFBE2E"/><path d="M21 5.12 V37.24" fill="none" stroke="#FFBE2E"/><path d="M13.08 37.24 H28.92" fill="none" stroke="#FFBE2E"/><path d="M9.12 11.28 H32.88" fill="none" stroke="#FFBE2E"/><path d="M3.84 24.92 H14.4" fill="none" stroke="#fff"/><path d="M27.6 24.92 H38.16" fill="none" stroke="#fff"/></g><path d="M36.5 29.5 V43.5" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 29.5 V43.5" fill="none" stroke="#5B7CFF"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#5B7CFF"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 42], amp: 5, cycles: 1, tone: "none", sfx: "clink", part: "base"}, {verb: "spin", part: "mark", pivot: [36.5, 36.5], turns: 1, duration: 520, sfx: "add", delay: 150}],
};
