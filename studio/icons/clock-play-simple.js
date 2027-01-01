// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "clock-play-simple",
  label: "Clock play simple",
  group: "Clocks & alarms",
  story: "Hands jump, play pops",
  color: "#2FA8F0",
  accent: "#2FC274",
  body: "metal",
  size: 0.8,
  simple: "clock-play",
  line: `<path class="s n" d="M25.37 37.08 L23.45 37.49 L21 37.68 L18.55 37.49 L16.63 37.08 L14.77 36.44 L12.58 35.33 L10.58 33.91 L9.15 32.56 L7.6 30.65 L6.58 28.97 L5.78 27.17 L5.19 25.3 L4.79 22.87 L4.73 20.91 L4.99 18.47 L5.46 16.56 L6.15 14.72 L7.07 12.98 L8.49 10.98 L9.84 9.55 L11.35 8.29 L13 7.22 L14.77 6.36 L17.1 5.59 L19.53 5.19 L21.49 5.13 L23.45 5.31 L25.37 5.72 L27.23 6.36 L29 7.22 L30.65 8.29 L32.51 9.89 L33.82 11.36 L34.93 12.98 L35.85 14.72 L36.54 16.56 L37.01 18.47 L37.27 20.91 L37.21 22.87 L36.92 24.82 L34.33 23.48 L33.34 23.16 L32.38 23.09 L31.39 23.1 L30.44 23.26 L29.53 23.57 L27.88 24.54 L26.64 25.99 L26.17 26.83 L25.84 27.74 L25.67 28.71 L25.6 36.32 Z"/><g data-part="mark"><path class="s ac" d="M32 29.4 L43.8 36.5 L32 43.6 Z"/></g><path d="M25.41 37.07 L24.21 37.36 L22.73 37.59 L21.5 37.67 L20.26 37.66 L18.77 37.53 L17.55 37.31 L16.11 36.93 L14.94 36.51 L13.81 36.01 L12.72 35.42 L11.67 34.74 L10.49 33.84 L9.58 33 L8.56 31.91 L7.8 30.93 L7.11 29.9 L6.51 28.81 L5.89 27.46 L5.47 26.29 L5.14 25.09 L4.91 23.87 L4.77 22.64 L4.72 21.15 L4.79 19.91 L4.95 18.68 L5.2 17.47 L5.63 16.04 L6.08 14.88 L6.74 13.55 L7.38 12.48 L8.1 11.47 L9.06 10.34 L10.12 9.29 L11.07 8.5 L12.08 7.78 L13.15 7.14 L14.48 6.48 L15.64 6.03 L17.07 5.6 L18.28 5.35 L19.76 5.17 L21 5.12 L22.24 5.17 L23.47 5.31 L24.69 5.54 L26.13 5.95 L27.52 6.48 L28.63 7.02 L29.92 7.78 L30.93 8.5 L31.88 9.29 L32.77 10.15 L33.59 11.08 L34.48 12.28 L35.14 13.33 L35.71 14.43 L36.29 15.81 L36.67 16.99 L36.96 18.19 L37.16 19.42 L37.27 20.9 L37.26 22.14 L37.16 23.38 L36.91 24.85"/><g data-part="hands0"><path d="M21 12.16 V21.4 L27.16 24.92"/></g>`,
  glyph: `<path class="b" d="M37.28 21.4 A16.28 16.28 0 0 1 21 37.68 A16.28 16.28 0 0 1 4.72 21.4 A16.28 16.28 0 0 1 21 5.12 A16.28 16.28 0 0 1 37.28 21.4 Z"/><path class="gap b" d="M32 29.4 L43.8 36.5 L32 43.6 Z"/><g data-part="hands0"><path class="ko i" d="M21 12.16 V21.4 L27.16 24.92"/></g><g data-part="mark"><path class="i" d="M32 29.4 L43.8 36.5 L32 43.6 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M37.28 21.4 A16.28 16.28 0 0 1 21 37.68 A16.28 16.28 0 0 1 4.72 21.4 A16.28 16.28 0 0 1 21 5.12 A16.28 16.28 0 0 1 37.28 21.4 Z" fill="#2FA8F0" stroke="#2FA8F0"/><path d="M32 29.4 L43.8 36.5 L32 43.6 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="hands0"><path d="M21 12.16 V21.4 L27.16 24.92" fill="none" stroke="#fff"/></g><g data-part="mark"><path d="M32 29.4 L43.8 36.5 L32 43.6 Z" fill="none" stroke="#2FC274"/></g></g></svg>`,
  parts: {mark: null, hands0: null},
  motion: [{verb: "spin", part: "hands0", pivot: [21, 21.4], style: "tick", step: 90, steps: 4}, {part: "mark", verb: "pop", scale: 1.3, sfx: "play", delay: 150}],
};
