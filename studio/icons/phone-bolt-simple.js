// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "phone-bolt-simple",
  label: "Phone bolt simple",
  group: "Calls & robots",
  story: "Handset rattles, bolt zaps",
  color: "#22C55E",
  accent: "#FFC83D",
  body: "plastic",
  size: 0.7,
  simple: "phone-bolt",
  line: `<g data-part="handset"><path class="s n" d="M25.13 35.69 L22.94 34.97 L20.85 34.08 L18.87 33.05 L16.63 31.61 L14.89 30.25 L13.28 28.76 L11.51 26.79 L10.18 25.02 L8.77 22.74 L7.57 20.3 L6.59 17.71 L5.95 15.45 L5.39 12.62 L5.16 10.16 L5.34 9.18 L5.53 8.72 L6.06 7.88 L6.4 7.51 L7.21 6.93 L8.13 6.56 L8.62 6.47 L14.84 6.44 L18.36 14.8 L13.96 18.32 L15.11 20.46 L15.92 21.67 L16.81 22.83 L17.79 23.92 L18.83 24.95 L19.95 25.9 L21.13 26.76 L22.78 27.78 L24.08 28.44 L27.6 24.04 L32 25.89 L31.76 26.56 L29.32 29.5 L28.27 30.92 L27.63 31.56 L27.42 31.95 L27.05 32.27 L26.18 33.42 L25.56 34.75 L25.48 35.23 Z"/><path d="M25.13 35.69 L22.94 34.97 L20.85 34.08 L18.87 33.05 L16.81 31.74 L15.06 30.39 L13.28 28.76 L11.65 26.96 L10.31 25.2 L9.57 24.09 L8.88 22.94 L7.76 20.72 L6.81 18.37 L6.06 15.91 L5.74 14.52 L5.47 13.1 L5.26 11.64 L5.15 10.41 L5.22 9.67 L5.34 9.18 L5.53 8.72 L5.91 8.07 L6.4 7.51 L6.99 7.06 L7.66 6.72 L8.38 6.51 L9.12 6.44 L14.84 6.44 L18.36 14.8 L13.96 18.32 L14.5 19.4 L15.23 20.66 L16.06 21.87 L16.97 23.02 L17.96 24.1 L19.02 25.11 L20.14 26.05 L21.13 26.76 L22.57 27.67 L24.08 28.44 L27.6 24.04 L32.12 25.94"/></g><g data-part="mark"><path class="liq" d="M38.8 28 L31.6 36.8 H41.4 L34.2 45.2"/></g>`,
  glyph: `<g data-part="handset"><path class="b" d="M14.84 6.44 l3.52 8.36 l-4.4 3.52 c2.02 4.4 5.72 8.1 10.12 10.12 l3.52 -4.4 l8.36 3.52 v5.28 a3.96 3.96 0 0 1 -4.22 3.96 C17.04 35.92 6.48 25.36 5.16 10.66 A3.96 3.96 0 0 1 9.12 6.44 Z"/></g><path class="gap i" d="M38.8 28 L31.6 36.8 H41.4 L34.2 45.2"/><g data-part="mark"><path class="i" d="M38.8 28 L31.6 36.8 H41.4 L34.2 45.2"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="handset"><path d="M14.84 6.44 l3.52 8.36 l-4.4 3.52 c2.02 4.4 5.72 8.1 10.12 10.12 l3.52 -4.4 l8.36 3.52 v5.28 a3.96 3.96 0 0 1 -4.22 3.96 C17.04 35.92 6.48 25.36 5.16 10.66 A3.96 3.96 0 0 1 9.12 6.44 Z" fill="#22C55E" stroke="#22C55E"/></g><path d="M38.8 28 L31.6 36.8 H41.4 L34.2 45.2" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M38.8 28 L31.6 36.8 H41.4 L34.2 45.2" fill="none" stroke="#FFC83D"/></g></g></svg>`,
  parts: {handset: null, mark: null},
  motion: [{verb: "ring", part: "handset", pivot: [21, 21.4], style: "rattle", amp: 7, cycles: 3, tone: "none", sfx: "phone-ring"}, {verb: "pop", part: "mark", scale: 1.35, sfx: "zap", delay: 150}],
};
