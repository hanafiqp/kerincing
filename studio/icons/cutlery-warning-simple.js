// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "cutlery-warning-simple",
  label: "Cutlery warning simple",
  group: "Kitchen & dining actions",
  story: "Fork taps, warning wobbles",
  color: "#4C9BF5",
  body: "metal",
  size: 0.2,
  simple: "cutlery-warning",
  line: `<g data-part="base"><path class="liq" d="M7.8 5.56 v8.36 a5.72 5.72 0 0 0 11.44 0 V5.56 M13.52 5.56 v31.68"/><path class="liq" d="M32 23.52 L32 5.56 L31.02 6.1 L30.12 6.71 L29.29 7.4 L28.38 8.32 L27.46 9.52 L27 10.27 L26.58 11.07 L25.89 12.78 L25.39 14.67 L25.11 16.45 L24.98 18.07 L24.96 24.92 L30.79 24.92"/></g><g data-part="mark"><path class="liq" d="M36.5 28.2 V37"/><circle class="pt" cx="36.5" cy="43.4" r="2.5"/></g>`,
  glyph: `<path class="gap i" d="M36.5 28.2 V37"/><path class="gap b" d="M39 43.4 A2.5 2.5 0 0 1 36.5 45.9 A2.5 2.5 0 0 1 34 43.4 A2.5 2.5 0 0 1 36.5 40.9 A2.5 2.5 0 0 1 39 43.4 Z"/><g data-part="base"><path class="i o" d="M7.8 5.56 v8.36 a5.72 5.72 0 0 0 11.44 0 V5.56"/><path class="i o" d="M13.52 5.56 v31.68"/><path class="i o" d="M32 37.24 V5.56 c-4.66 2.29 -7.04 7.04 -7.04 13.64 V24.92 h7.04"/></g><g data-part="mark"><path class="i o" d="M36.5 28.2 V37"/><circle class="pt" cx="36.5" cy="43.4" r="2.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M36.5 28.2 V37" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M39 43.4 A2.5 2.5 0 0 1 36.5 45.9 A2.5 2.5 0 0 1 34 43.4 A2.5 2.5 0 0 1 36.5 40.9 A2.5 2.5 0 0 1 39 43.4 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="base"><path d="M7.8 5.56 v8.36 a5.72 5.72 0 0 0 11.44 0 V5.56" fill="none" stroke="#4C9BF5" stroke-width="4.8"/><path d="M13.52 5.56 v31.68" fill="none" stroke="#4C9BF5" stroke-width="4.8"/><path d="M32 37.24 V5.56 c-4.66 2.29 -7.04 7.04 -7.04 13.64 V24.92 h7.04" fill="none" stroke="#4C9BF5" stroke-width="4.8"/></g><g data-part="mark"><path d="M36.5 28.2 V37" fill="none" stroke="#4C9BF5" stroke-width="4.8"/><circle cx="36.5" cy="43.4" r="2.5" fill="#4C9BF5"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 42], amp: 6, cycles: 1, tone: "none", sfx: "clink", part: "base"}, {verb: "ring", part: "mark", pivot: [36.5, 36.5], amp: 15, cycles: 3, tone: "none", sfx: "alert", delay: 150}],
};
