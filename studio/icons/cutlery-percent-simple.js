// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "cutlery-percent-simple",
  label: "Cutlery percent simple",
  group: "Kitchen & dining actions",
  story: "Fork taps, percent tilts",
  color: "#4C9BF5",
  body: "metal",
  size: 0.2,
  simple: "cutlery-percent",
  line: `<g data-part="base"><path class="liq" d="M7.8 5.56 v8.36 a5.72 5.72 0 0 0 11.44 0 V5.56 M13.52 5.56 v31.68"/><path class="liq" d="M32 22.02 L32 5.56 L31.02 6.1 L30.12 6.71 L29.29 7.4 L28.38 8.32 L27.71 9.16 L27.11 10.08 L26.58 11.07 L26.05 12.34 L25.75 13.24 L25.44 14.42 L25.21 15.67 L25.06 16.98 L24.96 18.91 L24.96 24.67"/></g><g data-part="mark"><path class="liq" d="M42.8 30.2 L30.2 42.8"/><circle class="pt" cx="31.4" cy="31.4" r="2.9"/><circle class="pt" cx="41.6" cy="41.6" r="2.9"/></g>`,
  glyph: `<g data-part="base"><path class="i o" d="M7.8 5.56 v8.36 a5.72 5.72 0 0 0 11.44 0 V5.56"/><path class="i o" d="M13.52 5.56 v31.68"/><path class="i o" d="M32 37.24 V5.56 c-4.66 2.29 -7.04 7.04 -7.04 13.64 V24.92 h7.04"/></g><path class="gap b" d="M29.5 36.5 A7 7 0 1 1 43.5 36.5 A7 7 0 1 1 29.5 36.5 Z"/><path class="gap i" d="M42.8 30.2 L30.2 42.8"/><path class="gap b" d="M34.3 31.4 A2.9 2.9 0 0 1 31.4 34.3 A2.9 2.9 0 0 1 28.5 31.4 A2.9 2.9 0 0 1 31.4 28.5 A2.9 2.9 0 0 1 34.3 31.4 Z"/><path class="gap b" d="M44.5 41.6 A2.9 2.9 0 0 1 41.6 44.5 A2.9 2.9 0 0 1 38.7 41.6 A2.9 2.9 0 0 1 41.6 38.7 A2.9 2.9 0 0 1 44.5 41.6 Z"/><g data-part="mark"><path class="i o" d="M42.8 30.2 L30.2 42.8"/><circle class="pt" cx="31.4" cy="31.4" r="2.9"/><circle class="pt" cx="41.6" cy="41.6" r="2.9"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M7.8 5.56 v8.36 a5.72 5.72 0 0 0 11.44 0 V5.56" fill="none" stroke="#4C9BF5" stroke-width="4.8"/><path d="M13.52 5.56 v31.68" fill="none" stroke="#4C9BF5" stroke-width="4.8"/><path d="M32 37.24 V5.56 c-4.66 2.29 -7.04 7.04 -7.04 13.64 V24.92 h7.04" fill="none" stroke="#4C9BF5" stroke-width="4.8"/></g><path d="M29.5 36.5 A7 7 0 1 1 43.5 36.5 A7 7 0 1 1 29.5 36.5 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M42.8 30.2 L30.2 42.8" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M34.3 31.4 A2.9 2.9 0 0 1 31.4 34.3 A2.9 2.9 0 0 1 28.5 31.4 A2.9 2.9 0 0 1 31.4 28.5 A2.9 2.9 0 0 1 34.3 31.4 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M44.5 41.6 A2.9 2.9 0 0 1 41.6 44.5 A2.9 2.9 0 0 1 38.7 41.6 A2.9 2.9 0 0 1 41.6 38.7 A2.9 2.9 0 0 1 44.5 41.6 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M42.8 30.2 L30.2 42.8" fill="none" stroke="#4C9BF5" stroke-width="4.8"/><circle cx="31.4" cy="31.4" r="2.9" fill="#4C9BF5"/><circle cx="41.6" cy="41.6" r="2.9" fill="#4C9BF5"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 42], amp: 6, cycles: 1, tone: "none", sfx: "clink", part: "base"}, {part: "mark", verb: "ring", pivot: [36.5, 36.5], amp: 14, cycles: 2, tone: "none", sfx: "percent", delay: 150}],
};
