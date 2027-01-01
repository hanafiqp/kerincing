// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "phone-plus-simple",
  label: "Phone plus simple",
  group: "Communication",
  story: "Handset rattles, plus spins in",
  color: "#22C55E",
  accent: "#5B7CFF",
  body: "plastic",
  size: 0.7,
  simple: "phone-plus",
  line: `<g data-part="handset"><path class="s n" d="M22.94 34.97 L20.85 34.08 L18.87 33.05 L16.99 31.86 L15.23 30.53 L13.59 29.07 L11.79 27.13 L10.43 25.39 L9.22 23.52 L7.95 21.13 L6.89 18.59 L6.06 15.91 L5.55 13.57 L5.16 10.66 L5.22 9.67 L5.53 8.72 L6.06 7.88 L6.4 7.51 L7.21 6.93 L8.13 6.56 L8.62 6.47 L14.84 6.44 L18.36 14.8 L13.96 18.32 L15.11 20.46 L15.92 21.67 L16.81 22.83 L17.79 23.92 L18.83 24.95 L20.73 26.48 L22.36 27.54 L24.08 28.44 L27.6 24.04 L31.12 25.52 L30.98 26.3 L30.51 27.27 L30.22 28.34 L30.12 30.01 L29.72 30.13 L28.04 30.28 L26.57 30.9 L25.61 31.46 L24.51 32.62 L23.85 33.5 L23.45 34.49 Z"/><path d="M23.16 35.05 L21.06 34.18 L19.06 33.16 L17.17 31.99 L15.4 30.67 L13.75 29.22 L12.22 27.63 L10.83 25.92 L9.57 24.09 L8.35 21.94 L7.3 19.67 L6.45 17.27 L5.79 14.75 L5.32 12.13 L5.16 10.66 L5.16 10.16 L5.22 9.67 L5.43 8.95 L5.64 8.5 L6.06 7.88 L6.4 7.51 L6.99 7.06 L7.66 6.72 L8.38 6.51 L9.12 6.44 L14.84 6.44 L18.36 14.8 L13.96 18.32 L14.5 19.4 L15.23 20.66 L15.92 21.67 L16.81 22.83 L17.79 23.92 L18.83 24.95 L19.95 25.9 L20.93 26.63 L22.57 27.67 L24.08 28.44 L27.6 24.04 L31.22 25.56"/></g><g data-part="mark"><path class="liq" d="M36.5 29.5 V43.5 M29.5 36.5 H43.5"/></g>`,
  glyph: `<g data-part="handset"><path class="b" d="M14.84 6.44 l3.52 8.36 l-4.4 3.52 c2.02 4.4 5.72 8.1 10.12 10.12 l3.52 -4.4 l8.36 3.52 v5.28 a3.96 3.96 0 0 1 -4.22 3.96 C17.04 35.92 6.48 25.36 5.16 10.66 A3.96 3.96 0 0 1 9.12 6.44 Z"/></g><path class="gap i" d="M36.5 29.5 V43.5"/><path class="gap i" d="M29.5 36.5 H43.5"/><g data-part="mark"><path class="i" d="M36.5 29.5 V43.5"/><path class="i" d="M29.5 36.5 H43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="handset"><path d="M14.84 6.44 l3.52 8.36 l-4.4 3.52 c2.02 4.4 5.72 8.1 10.12 10.12 l3.52 -4.4 l8.36 3.52 v5.28 a3.96 3.96 0 0 1 -4.22 3.96 C17.04 35.92 6.48 25.36 5.16 10.66 A3.96 3.96 0 0 1 9.12 6.44 Z" fill="#22C55E" stroke="#22C55E"/></g><path d="M36.5 29.5 V43.5" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 29.5 V43.5" fill="none" stroke="#5B7CFF"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#5B7CFF"/></g></g></svg>`,
  parts: {handset: null, mark: null},
  motion: [{verb: "ring", part: "handset", pivot: [21, 21.4], style: "rattle", amp: 7, cycles: 3, tone: "none", sfx: "phone-ring"}, {verb: "spin", part: "mark", pivot: [36.5, 36.5], turns: 1, duration: 520, sfx: "add", delay: 150}],
};
