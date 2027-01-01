// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "home-warning-simple",
  label: "Home warning simple",
  group: "Home actions",
  story: "Door knocks, warning wobbles",
  color: "#FF8A3D",
  accent: "#FF5263",
  body: "wood",
  size: 2.4,
  simple: "home-warning",
  line: `<g data-part="base"><path class="s n" d="M32.44 22.97 L32.44 16.56 L9.56 16.56 L9.59 33.32 L9.82 34.24 L10.01 34.68 L10.56 35.47 L11.27 36.1 L12.12 36.54 L12.57 36.68 L13.52 36.8 L28.48 36.8 L29.43 36.68 L29.88 36.54 L30.15 36.25 L30.2 35.94 L30.1 28.1 L30.22 27.3 L30.65 25.67 L31 24.94 L31.45 24.32 L31.97 23.8 Z"/><path d="M5.16 20.08 L21 6.44 L36.84 20.08 M9.56 16.56 L9.57 33.09 L9.68 33.82 L9.94 34.53 L10.32 35.17 L10.81 35.73 L11.19 36.04 L11.83 36.42 L12.54 36.68 L13.27 36.79 L28.48 36.8 L29.22 36.73 L29.94 36.52 M32.44 23.22 L32.44 16.56"/><path d="M17.04 36.8 V27.56 a2.2 2.2 0 0 1 2.2 -2.2 h3.52 a2.2 2.2 0 0 1 2.2 2.2 v9.24"/></g><g data-part="mark"><path class="liq" d="M36.5 28.2 V37"/><circle class="pt ac" cx="36.5" cy="43.4" r="2.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M9.56 16.56 V32.84 a3.96 3.96 0 0 0 3.96 3.96 h14.96 A3.96 3.96 0 0 0 32.44 32.84 V16.56"/><path class="i" d="M5.16 20.08 L21 6.44 l15.84 13.64"/><path class="ko i" d="M17.04 36.8 V27.56 a2.2 2.2 0 0 1 2.2 -2.2 h3.52 a2.2 2.2 0 0 1 2.2 2.2 v9.24"/></g><path class="gap i" d="M36.5 28.2 V37"/><path class="gap b" d="M39 43.4 A2.5 2.5 0 0 1 36.5 45.9 A2.5 2.5 0 0 1 34 43.4 A2.5 2.5 0 0 1 36.5 40.9 A2.5 2.5 0 0 1 39 43.4 Z"/><g data-part="mark"><path class="i" d="M36.5 28.2 V37"/><circle class="pt" cx="36.5" cy="43.4" r="2.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M9.56 16.56 V32.84 a3.96 3.96 0 0 0 3.96 3.96 h14.96 A3.96 3.96 0 0 0 32.44 32.84 V16.56" fill="#FF8A3D" stroke="#FF8A3D"/><path d="M5.16 20.08 L21 6.44 l15.84 13.64" fill="none" stroke="#FF8A3D"/><path d="M17.04 36.8 V27.56 a2.2 2.2 0 0 1 2.2 -2.2 h3.52 a2.2 2.2 0 0 1 2.2 2.2 v9.24" fill="none" stroke="#fff"/></g><path d="M36.5 28.2 V37" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M39 43.4 A2.5 2.5 0 0 1 36.5 45.9 A2.5 2.5 0 0 1 34 43.4 A2.5 2.5 0 0 1 36.5 40.9 A2.5 2.5 0 0 1 39 43.4 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 28.2 V37" fill="none" stroke="#FF5263"/><circle cx="36.5" cy="43.4" r="2.5" fill="#FF5263"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 42], amp: 3, cycles: 1, tone: "none", sfx: "chop", part: "base"}, {verb: "ring", part: "mark", pivot: [36.5, 36.5], amp: 15, cycles: 3, tone: "none", sfx: "alert", delay: 150}],
};
