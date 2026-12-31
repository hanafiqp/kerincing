// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "bell-warning-simple",
  label: "Bell warning simple",
  group: "Reminders",
  story: "Bell swings, warning wobbles",
  color: "#FFB020",
  accent: "#FF5263",
  body: "metal",
  size: 0.8,
  simple: "bell-warning",
  line: `<g data-part="bell"><path class="s n" d="M32.1 23.52 L32.09 16.61 L31.97 15.24 L31.59 13.5 L30.98 11.87 L29.89 10.04 L29.08 9.07 L28.48 8.47 L27.14 7.43 L26.01 6.79 L25.2 6.43 L23.92 6 L23.02 5.8 L21.59 5.62 L20.6 5.58 L18.65 5.72 L17.73 5.89 L16.41 6.27 L15.59 6.6 L14.43 7.2 L13.71 7.67 L12.72 8.47 L12.12 9.07 L11.31 10.04 L10.62 11.11 L10.05 12.27 L9.61 13.5 L9.3 14.79 L9.11 16.61 L9.1 23.52 L4.96 31.34 L29.79 31.34 L30.13 31.13 L30.14 28.2 L30.41 26.25 L31.02 24.93 L31.41 24.33 L31.88 23.84 Z"/><path d="M32.1 23.52 L32.07 16.14 L31.97 15.22 L31.8 14.32 L31.58 13.45 L31.29 12.62 L30.85 11.62 L30.32 10.68 L29.71 9.8 L29.01 8.99 L28.24 8.26 L27.38 7.6 L26.46 7.02 L25.46 6.54 L24.18 6.08 L23.05 5.8 L21.85 5.64 L20.6 5.58 L19.35 5.64 L17.92 5.85 L16.8 6.14 L15.53 6.63 L14.55 7.13 L13.47 7.85 L12.64 8.54 L11.76 9.47 L10.99 10.5 L10.35 11.62 L9.83 12.82 L9.5 13.88 L9.23 15.22 L9.11 16.61 L9.1 23.52 L4.96 31.34 L30.03 31.34"/><path d="M16 37.32 C16.92 38.98 18.58 39.9 20.6 39.9 C22.62 39.9 24.28 38.98 25.2 37.32"/></g><g data-part="mark"><path class="liq" d="M36.5 28.2 V37"/><circle class="pt ac" cx="36.5" cy="43.4" r="2.5"/></g>`,
  glyph: `<g data-part="bell"><path class="b" d="M20.6 5.58 C13.7 5.58 9.1 10.64 9.1 17.08 L9.1 23.52 L4.96 31.34 L36.24 31.34 L32.1 23.52 L32.1 17.08 C32.1 10.64 27.5 5.58 20.6 5.58 Z"/><path class="i" d="M16 37.32 C16.92 38.98 18.58 39.9 20.6 39.9 C22.62 39.9 24.28 38.98 25.2 37.32"/></g><path class="gap i" d="M36.5 28.2 V37"/><path class="gap b" d="M39 43.4 A2.5 2.5 0 0 1 36.5 45.9 A2.5 2.5 0 0 1 34 43.4 A2.5 2.5 0 0 1 36.5 40.9 A2.5 2.5 0 0 1 39 43.4 Z"/><g data-part="mark"><path class="i" d="M36.5 28.2 V37"/><circle class="pt" cx="36.5" cy="43.4" r="2.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="bell"><path d="M20.6 5.58 C13.7 5.58 9.1 10.64 9.1 17.08 L9.1 23.52 L4.96 31.34 L36.24 31.34 L32.1 23.52 L32.1 17.08 C32.1 10.64 27.5 5.58 20.6 5.58 Z" fill="#FFB020" stroke="#FFB020"/><path d="M16 37.32 C16.92 38.98 18.58 39.9 20.6 39.9 C22.62 39.9 24.28 38.98 25.2 37.32" fill="none" stroke="#FFB020"/></g><path d="M36.5 28.2 V37" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M39 43.4 A2.5 2.5 0 0 1 36.5 45.9 A2.5 2.5 0 0 1 34 43.4 A2.5 2.5 0 0 1 36.5 40.9 A2.5 2.5 0 0 1 39 43.4 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 28.2 V37" fill="none" stroke="#FF5263"/><circle cx="36.5" cy="43.4" r="2.5" fill="#FF5263"/></g></g></svg>`,
  parts: {bell: null, mark: null},
  motion: [{verb: "ring", part: "bell", pivot: [20.6, 7], amp: 9, cycles: 2, tone: "bell", pitch: 1180}, {verb: "ring", part: "mark", pivot: [36.5, 36.5], amp: 15, cycles: 3, tone: "none", sfx: "alert", delay: 150}],
};
