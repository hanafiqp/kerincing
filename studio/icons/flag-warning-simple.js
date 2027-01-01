// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "flag-warning-simple",
  label: "Flag warning simple",
  group: "Goals & flags",
  story: "Flag waves, warning wobbles",
  color: "#FF5263",
  accent: "#FFC83D",
  body: "cloth",
  size: 1.2,
  simple: "flag-warning",
  line: `<g data-part="cloth"><path class="s n" d="M30.22 25.77 L28.84 25.97 L27.49 26.02 L26.16 25.92 L24.85 25.67 L22.71 24.93 L19.68 23.33 L18.36 22.77 L17.04 22.38 L15.28 22.1 L13.52 22.1 L11.76 22.38 L10 22.94 L7.8 24.04 L7.8 7.32 L9.56 6.4 L11.76 5.66 L13.08 5.42 L14.4 5.34 L15.72 5.42 L17.04 5.66 L19.24 6.4 L22.28 8.01 L23.56 8.56 L25.29 9.05 L27.04 9.28 L28.84 9.25 L30.68 8.95 L32.59 8.39 L35.08 7.32 L35.08 21.58 L34.87 22.04 L33.91 22.38 L33.46 22.67 L33.22 22.72 L31.81 23.86 L31.02 24.93 L30.65 25.67 Z"/><path d="M7.8 7.32 L8.69 6.82 L9.81 6.3 L10.71 5.96 L11.6 5.7 L12.5 5.5 L13.39 5.39 L14.29 5.34 L15.41 5.39 L16.3 5.5 L17.2 5.7 L18.76 6.21 L20.11 6.82 L22.28 8.01 L23.13 8.39 L23.99 8.7 L25.07 9 L25.94 9.17 L26.82 9.27 L27.71 9.3 L29.29 9.2 L30.22 9.05 L31.15 8.84 L33.08 8.21 L35.08 7.32 L35.08 21.79 M30.45 25.72 L29.06 25.95 L27.71 26.02 L26.38 25.95 L24.85 25.67 L23.78 25.35 L22.71 24.93 L21.64 24.4 L19.88 23.43 L18.54 22.84 L16.97 22.36 L16.08 22.19 L15.18 22.09 L14.29 22.06 L13.39 22.11 L12.5 22.22 L11.38 22.47 L10.48 22.76 L9.59 23.11 L8.69 23.54 L7.8 24.04"/></g><path d="M7.8 4.68 V38.12"/><g data-part="mark"><path class="liq" d="M36.5 28.2 V37"/><circle class="pt ac" cx="36.5" cy="43.4" r="2.5"/></g>`,
  glyph: `<g data-part="cloth"><path class="b" d="M7.8 7.32 C12.2 4.68 16.6 4.68 21 7.32 C25.4 9.96 29.8 9.96 35.08 7.32 L35.08 24.04 C29.8 26.68 25.4 26.68 21 24.04 C16.6 21.4 12.2 21.4 7.8 24.04"/></g><path class="i" d="M7.8 4.68 L7.8 7.67"/><path class="i" d="M7.8 24.15 L7.8 38.12"/><path class="ko i" d="M7.8 7.67 L7.8 24.15"/><path class="gap i" d="M36.5 28.2 V37"/><path class="gap b" d="M39 43.4 A2.5 2.5 0 0 1 36.5 45.9 A2.5 2.5 0 0 1 34 43.4 A2.5 2.5 0 0 1 36.5 40.9 A2.5 2.5 0 0 1 39 43.4 Z"/><g data-part="mark"><path class="i" d="M36.5 28.2 V37"/><circle class="pt" cx="36.5" cy="43.4" r="2.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="cloth"><path d="M7.8 7.32 C12.2 4.68 16.6 4.68 21 7.32 C25.4 9.96 29.8 9.96 35.08 7.32 L35.08 24.04 C29.8 26.68 25.4 26.68 21 24.04 C16.6 21.4 12.2 21.4 7.8 24.04" fill="#FF5263" stroke="#FF5263"/></g><path d="M7.8 4.68 L7.8 7.67" fill="none" stroke="#FF5263"/><path d="M7.8 24.15 L7.8 38.12" fill="none" stroke="#FF5263"/><path d="M7.8 7.67 L7.8 24.15" fill="none" stroke="#fff"/><path d="M36.5 28.2 V37" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M39 43.4 A2.5 2.5 0 0 1 36.5 45.9 A2.5 2.5 0 0 1 34 43.4 A2.5 2.5 0 0 1 36.5 40.9 A2.5 2.5 0 0 1 39 43.4 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 28.2 V37" fill="none" stroke="#FFC83D"/><circle cx="36.5" cy="43.4" r="2.5" fill="#FFC83D"/></g></g></svg>`,
  parts: {cloth: null, mark: null},
  motion: [{verb: "ring", part: "cloth", pivot: [7.8, 16.1], amp: 7, cycles: 2, tone: "none", sfx: "rustle"}, {verb: "ring", part: "mark", pivot: [36.5, 36.5], amp: 15, cycles: 3, tone: "none", sfx: "alert", delay: 150}],
};
