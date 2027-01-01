// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "toilet-warning-simple",
  label: "Toilet warning simple",
  group: "Room & key actions",
  story: "Cistern fills, warning wobbles",
  color: "#7A86E0",
  accent: "#FFC83D",
  body: "ceramic",
  size: 1.8,
  simple: "toilet-warning",
  line: `<g data-part="base"><path class="s n" d="M29.92 31.47 L28.66 31.91 L27.76 32.13 L25.84 32.4 L27.6 38.12 L12.2 38.12 L13.52 31.96 L12.19 30.85 L11.33 29.9 L10.58 28.84 L9.95 27.67 L9.29 25.95 L8.96 24.54 L8.75 23.02 L8.68 21.4 L35.96 21.4 L35.96 21.66 L33.53 22.55 L33.1 22.85 L31.53 24.17 L30.94 25.08 L30.68 25.54 L30.21 27.19 L30.12 28.96 L30.13 31.27 Z"/><path d="M8.68 21.4 V7.76 A2.64 2.64 0 0 1 11.32 5.12 H15.72 A2.64 2.64 0 0 1 18.36 7.76 V21.4"/><path d="M29.92 31.47 L28.87 31.85 L27.99 32.08 L26.82 32.3 L25.84 32.4 L27.6 38.12 L12.2 38.12 L13.52 31.96 L12.33 30.98 L11.43 30.02 L10.53 28.76 L9.9 27.57 L9.32 26.03 L8.97 24.6 L8.75 23.05 L8.68 21.4 L18.36 21.4"/><path d="M18.36 21.4 H35.96"/></g><g data-part="mark"><path class="liq" d="M36.5 28.2 V37"/><circle class="pt ac" cx="36.5" cy="43.4" r="2.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M35.96 21.4 C35.96 28 32 31.96 25.84 32.4 L27.6 38.12 H12.2 L13.52 31.96 C10.44 29.76 8.68 26.24 8.68 21.4 H18.36"/><path class="i" d="M8.68 21.4 V7.76 A2.64 2.64 0 0 1 11.32 5.12 H15.72 A2.64 2.64 0 0 1 18.36 7.76 V21.4"/><path class="i" d="M18.36 21.4 H35.96"/></g><path class="gap i" d="M36.5 28.2 V37"/><path class="gap b" d="M39 43.4 A2.5 2.5 0 0 1 36.5 45.9 A2.5 2.5 0 0 1 34 43.4 A2.5 2.5 0 0 1 36.5 40.9 A2.5 2.5 0 0 1 39 43.4 Z"/><g data-part="mark"><path class="i" d="M36.5 28.2 V37"/><circle class="pt" cx="36.5" cy="43.4" r="2.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M35.96 21.4 C35.96 28 32 31.96 25.84 32.4 L27.6 38.12 H12.2 L13.52 31.96 C10.44 29.76 8.68 26.24 8.68 21.4 H18.36" fill="#7A86E0" stroke="#7A86E0"/><path d="M8.68 21.4 V7.76 A2.64 2.64 0 0 1 11.32 5.12 H15.72 A2.64 2.64 0 0 1 18.36 7.76 V21.4" fill="none" stroke="#7A86E0"/><path d="M18.36 21.4 H35.96" fill="none" stroke="#7A86E0"/></g><path d="M36.5 28.2 V37" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M39 43.4 A2.5 2.5 0 0 1 36.5 45.9 A2.5 2.5 0 0 1 34 43.4 A2.5 2.5 0 0 1 36.5 40.9 A2.5 2.5 0 0 1 39 43.4 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 28.2 V37" fill="none" stroke="#FFC83D"/><circle cx="36.5" cy="43.4" r="2.5" fill="#FFC83D"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "slide", by: [0, -2], hold: 50, sfx: "drip", part: "base"}, {verb: "ring", part: "mark", pivot: [36.5, 36.5], amp: 15, cycles: 3, tone: "none", sfx: "alert", delay: 150}],
};
