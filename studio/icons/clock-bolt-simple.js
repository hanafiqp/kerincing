// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "clock-bolt-simple",
  label: "Clock bolt simple",
  group: "Clocks & alarms",
  story: "Hands jump, bolt zaps",
  color: "#2FA8F0",
  accent: "#FFC83D",
  body: "metal",
  size: 0.8,
  simple: "clock-bolt",
  line: `<path class="s n" d="M24.9 37.21 L22.47 37.61 L20.51 37.67 L18.07 37.41 L15.69 36.79 L13.87 36.04 L11.75 34.8 L9.84 33.25 L8.18 31.44 L7.07 29.82 L5.96 27.63 L5.19 25.3 L4.79 22.87 L4.75 20.42 L4.99 18.47 L5.61 16.09 L6.58 13.83 L7.6 12.15 L8.81 10.6 L10.2 9.21 L11.75 8 L13.43 6.98 L15.23 6.18 L17.1 5.59 L19.04 5.24 L21.49 5.13 L23.45 5.31 L25.37 5.72 L27.23 6.36 L29 7.22 L30.65 8.29 L32.16 9.55 L33.51 10.98 L34.4 12.15 L35.18 13.4 L35.85 14.72 L36.39 16.09 L37.01 18.47 L37.21 19.93 L37.28 21.4 L36.27 22.2 L35.34 22.65 L33.75 24.1 L32.52 25.71 L26.99 32.39 L26.13 33.59 L25.75 34.25 L25.34 35.69 L25.3 36.44 Z"/><path d="M25.17 37.14 L23.96 37.41 L22.73 37.59 L21.5 37.67 L20.26 37.66 L19.02 37.56 L17.79 37.36 L16.59 37.07 L15.41 36.69 L14.26 36.22 L13.15 35.66 L11.88 34.88 L10.88 34.15 L9.94 33.34 L9.06 32.46 L8.25 31.52 L7.52 30.52 L6.86 29.47 L6.29 28.37 L5.71 26.99 L5.33 25.81 L5.04 24.61 L4.84 23.38 L4.74 22.14 L4.73 20.9 L4.81 19.67 L4.99 18.44 L5.26 17.23 L5.63 16.04 L6.08 14.88 L6.74 13.55 L7.38 12.48 L8.1 11.47 L9.06 10.34 L9.94 9.46 L10.88 8.65 L11.88 7.92 L12.93 7.26 L14.03 6.69 L15.17 6.2 L16.35 5.8 L17.55 5.49 L18.77 5.27 L20.01 5.15 L21.25 5.12 L22.49 5.19 L23.72 5.35 L25.17 5.66 L26.36 6.03 L27.52 6.48 L28.63 7.02 L29.92 7.78 L30.93 8.5 L31.88 9.29 L32.77 10.15 L33.59 11.08 L34.34 12.07 L35.02 13.12 L35.71 14.43 L36.2 15.57 L36.6 16.75 L36.91 17.95 L37.13 19.17 L37.25 20.41 L37.28 21.65"/><g data-part="hands0"><path d="M21 12.16 V21.4 L27.16 24.92"/></g><g data-part="mark"><path class="liq" d="M38.8 28 L31.6 36.8 H41.4 L34.2 45.2"/></g>`,
  glyph: `<path class="b" d="M37.28 21.4 A16.28 16.28 0 0 1 21 37.68 A16.28 16.28 0 0 1 4.72 21.4 A16.28 16.28 0 0 1 21 5.12 A16.28 16.28 0 0 1 37.28 21.4 Z"/><path class="gap i" d="M38.8 28 L31.6 36.8 H41.4 L34.2 45.2"/><g data-part="hands0"><path class="ko i" d="M21 12.16 V21.4 L27.16 24.92"/></g><g data-part="mark"><path class="i" d="M38.8 28 L31.6 36.8 H41.4 L34.2 45.2"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M37.28 21.4 A16.28 16.28 0 0 1 21 37.68 A16.28 16.28 0 0 1 4.72 21.4 A16.28 16.28 0 0 1 21 5.12 A16.28 16.28 0 0 1 37.28 21.4 Z" fill="#2FA8F0" stroke="#2FA8F0"/><path d="M38.8 28 L31.6 36.8 H41.4 L34.2 45.2" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="hands0"><path d="M21 12.16 V21.4 L27.16 24.92" fill="none" stroke="#fff"/></g><g data-part="mark"><path d="M38.8 28 L31.6 36.8 H41.4 L34.2 45.2" fill="none" stroke="#FFC83D"/></g></g></svg>`,
  parts: {hands0: null, mark: null},
  motion: [{verb: "spin", part: "hands0", pivot: [21, 21.4], style: "tick", step: 90, steps: 4}, {verb: "pop", part: "mark", scale: 1.35, sfx: "zap", delay: 150}],
};
