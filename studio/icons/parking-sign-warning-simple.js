// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "parking-sign-warning-simple",
  label: "Parking sign warning simple",
  group: "Building actions",
  story: "Sign sways, warning wobbles",
  color: "#4A90FF",
  accent: "#FFC83D",
  body: "metal",
  size: 1.2,
  simple: "parking-sign-warning",
  line: `<g data-part="base"><path class="s n" d="M29.74 29.76 L11.27 29.73 L10.31 29.51 L9.42 29.09 L9.02 28.8 L8.32 28.1 L8.03 27.7 L7.61 26.81 L7.47 26.34 L7.36 25.36 L7.36 8.64 L7.47 7.66 L7.8 6.73 L8.32 5.9 L9.02 5.2 L9.85 4.68 L10.31 4.49 L10.78 4.35 L11.76 4.24 L30.24 4.24 L31.22 4.35 L32.15 4.68 L32.98 5.2 L33.68 5.9 L33.97 6.3 L34.39 7.19 L34.61 8.15 L34.64 21.92 L34.3 22.21 L32.93 22.89 L32.31 23.38 L31.51 24.29 L30.83 25.24 L30.36 26.39 L30.14 27.71 L30.14 29.46 Z"/><path d="M29.99 29.76 L11.51 29.75 L10.54 29.59 L9.85 29.32 L9.21 28.95 L8.65 28.47 L8.17 27.91 L7.69 27.04 L7.47 26.34 L7.37 25.61 L7.37 8.39 L7.53 7.42 L7.91 6.51 L8.17 6.09 L8.65 5.53 L9.42 4.91 L10.31 4.49 L10.78 4.35 L11.51 4.25 L30.24 4.24 L30.73 4.27 L31.46 4.41 L32.37 4.79 L33.17 5.36 L33.83 6.09 L34.09 6.51 L34.39 7.19 L34.61 8.15 L34.64 21.87"/><path d="M17.92 23.6 V10.84 H21.88 A4.05 4.05 0 0 1 21.88 18.94 H17.92"/><path d="M21 29.76 V38.56"/></g><g data-part="mark"><path class="liq" d="M36.5 28.2 V37"/><circle class="pt ac" cx="36.5" cy="43.4" r="2.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M11.76 4.24 H30.24 A4.4 4.4 0 0 1 34.64 8.64 V25.36 A4.4 4.4 0 0 1 30.24 29.76 H11.76 A4.4 4.4 0 0 1 7.36 25.36 V8.64 A4.4 4.4 0 0 1 11.76 4.24 Z"/><path class="i" d="M21 29.76 V38.56"/><path class="ko i" d="M17.92 23.6 V10.84 H21.88 A4.05 4.05 0 0 1 21.88 18.94 H17.92"/></g><path class="gap i" d="M36.5 28.2 V37"/><path class="gap b" d="M39 43.4 A2.5 2.5 0 0 1 36.5 45.9 A2.5 2.5 0 0 1 34 43.4 A2.5 2.5 0 0 1 36.5 40.9 A2.5 2.5 0 0 1 39 43.4 Z"/><g data-part="mark"><path class="i" d="M36.5 28.2 V37"/><circle class="pt" cx="36.5" cy="43.4" r="2.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M11.76 4.24 H30.24 A4.4 4.4 0 0 1 34.64 8.64 V25.36 A4.4 4.4 0 0 1 30.24 29.76 H11.76 A4.4 4.4 0 0 1 7.36 25.36 V8.64 A4.4 4.4 0 0 1 11.76 4.24 Z" fill="#4A90FF" stroke="#4A90FF"/><path d="M21 29.76 V38.56" fill="none" stroke="#4A90FF"/><path d="M17.92 23.6 V10.84 H21.88 A4.05 4.05 0 0 1 21.88 18.94 H17.92" fill="none" stroke="#fff"/></g><path d="M36.5 28.2 V37" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M39 43.4 A2.5 2.5 0 0 1 36.5 45.9 A2.5 2.5 0 0 1 34 43.4 A2.5 2.5 0 0 1 36.5 40.9 A2.5 2.5 0 0 1 39 43.4 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 28.2 V37" fill="none" stroke="#FFC83D"/><circle cx="36.5" cy="43.4" r="2.5" fill="#FFC83D"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 42], amp: 5, cycles: 1, tone: "none", sfx: "clink", part: "base"}, {verb: "ring", part: "mark", pivot: [36.5, 36.5], amp: 15, cycles: 3, tone: "none", sfx: "alert", delay: 150}],
};
