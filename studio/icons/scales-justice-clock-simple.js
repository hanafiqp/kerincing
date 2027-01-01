// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "scales-justice-clock-simple",
  label: "Scales of justice clock simple",
  group: "Money states",
  story: "Scales settle, hands tick",
  color: "#FFBE2E",
  accent: "#B98CFF",
  body: "metal",
  size: 1.2,
  simple: "scales-justice-clock",
  line: `<g data-part="base"><path class="s" d="M9.12 11.28 L3.84 24.92 C3.84 33.28 14.4 33.28 14.4 24.92 Z"/><path class="s n" d="M36.05 19.46 L32.88 11.28 L29.36 20.37 L29.74 20.63 L31.27 20.16 L32.58 19.89 L34.17 19.72 L35.76 19.72 Z"/><path d="M21 5.12 L21 28.53 M13.08 37.24 L19.76 37.24"/><path d="M9.12 11.28 H32.88"/><path d="M3.84 24.92 H14.4"/><path d="M36.1 19.6 L32.88 11.28 L29.3 20.53"/></g><g data-part="mark"><path class="s ac" d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z"/><g data-part="hands"><path d="M35 30.8 V35.4 L38 37.4"/></g></g>`,
  glyph: `<g data-part="base"><path class="b" d="M9.12 11.28 L3.84 24.92 C3.84 33.28 14.4 33.28 14.4 24.92 Z"/><path class="b" d="M32.88 11.28 L27.6 24.92 C27.6 33.28 38.16 33.28 38.16 24.92 Z"/><path class="i" d="M21 5.12 V37.24"/><path class="i" d="M13.08 37.24 H28.92"/><path class="i" d="M9.12 11.28 H32.88"/><path class="ko i" d="M3.84 24.92 H14.4"/><path class="ko i" d="M27.6 24.92 H38.16"/></g><path class="gap b" d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z"/><path class="gap i" d="M35 30.8 V35.4 L38 37.4"/><g data-part="mark"><path class="i" d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z"/><g data-part="hands"><path class="i" d="M35 30.8 V35.4 L38 37.4"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M9.12 11.28 L3.84 24.92 C3.84 33.28 14.4 33.28 14.4 24.92 Z" fill="#FFBE2E" stroke="#FFBE2E"/><path d="M32.88 11.28 L27.6 24.92 C27.6 33.28 38.16 33.28 38.16 24.92 Z" fill="#FFBE2E" stroke="#FFBE2E"/><path d="M21 5.12 V37.24" fill="none" stroke="#FFBE2E"/><path d="M13.08 37.24 H28.92" fill="none" stroke="#FFBE2E"/><path d="M9.12 11.28 H32.88" fill="none" stroke="#FFBE2E"/><path d="M3.84 24.92 H14.4" fill="none" stroke="#fff"/><path d="M27.6 24.92 H38.16" fill="none" stroke="#fff"/></g><path d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M35 30.8 V35.4 L38 37.4" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z" fill="none" stroke="#B98CFF"/><g data-part="hands"><path d="M35 30.8 V35.4 L38 37.4" fill="none" stroke="#B98CFF"/></g></g></g></svg>`,
  parts: {base: null, mark: null, hands: "mark"},
  motion: [{verb: "ring", pivot: [24, 42], amp: 5, cycles: 1, tone: "none", sfx: "clink", part: "base"}, {verb: "spin", part: "hands", pivot: [36.5, 36.5], style: "tick", step: 90, steps: 4, delay: 50}],
};
