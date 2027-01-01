// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "clock-plus-simple",
  label: "Clock plus simple",
  group: "Basic places & time",
  story: "Hands jump, plus spins in",
  color: "#2FA8F0",
  accent: "#FFC83D",
  body: "metal",
  size: 0.8,
  simple: "clock-plus",
  line: `<path class="s n" d="M22.96 37.56 L21 37.68 L19.04 37.56 L17.1 37.21 L15.23 36.62 L13.43 35.82 L11.75 34.8 L10.2 33.59 L8.81 32.2 L7.6 30.65 L6.58 28.97 L5.78 27.17 L5.19 25.3 L4.84 23.36 L4.72 21.4 L4.84 19.44 L5.19 17.5 L5.96 15.17 L6.82 13.4 L8.18 11.36 L9.49 9.89 L10.96 8.58 L13 7.22 L14.77 6.36 L17.1 5.59 L19.53 5.19 L21.49 5.13 L23.45 5.31 L25.37 5.72 L27.68 6.55 L29.42 7.47 L31.42 8.89 L32.85 10.24 L34.11 11.75 L34.93 12.98 L35.85 14.72 L36.39 16.09 L36.81 17.5 L37.16 19.44 L37.27 20.91 L37.21 22.87 L36.29 23.2 L35.39 23.25 L34.5 23.45 L33.66 23.81 L32.18 24.88 L31.02 26.28 L30.6 27.1 L30.15 28.9 L30.13 29.86 L29.47 30.11 L27.68 30.44 L26.77 30.75 L25.96 31.2 L24.58 32.42 L23.65 33.97 L23.22 35.73 L23.2 36.64 Z"/><path d="M22.98 37.56 L21.74 37.66 L20.26 37.66 L19.02 37.56 L17.79 37.36 L16.59 37.07 L15.41 36.69 L14.26 36.22 L13.15 35.66 L12.08 35.02 L11.07 34.3 L10.12 33.51 L9.23 32.65 L8.41 31.72 L7.66 30.73 L6.98 29.68 L6.39 28.59 L5.89 27.46 L5.47 26.29 L5.14 25.09 L4.91 23.87 L4.77 22.64 L4.72 21.4 L4.77 20.16 L4.91 18.93 L5.14 17.71 L5.47 16.51 L5.89 15.34 L6.39 14.21 L6.98 13.12 L7.66 12.07 L8.56 10.89 L9.4 9.98 L10.3 9.13 L11.27 8.35 L12.29 7.64 L13.37 7.02 L14.48 6.48 L15.64 6.03 L16.83 5.66 L18.04 5.39 L19.27 5.21 L20.5 5.13 L21.74 5.14 L22.98 5.24 L24.45 5.49 L25.65 5.8 L26.83 6.2 L27.97 6.69 L29.07 7.26 L30.12 7.92 L31.12 8.65 L32.06 9.46 L32.94 10.34 L33.75 11.28 L34.48 12.28 L35.14 13.33 L35.71 14.43 L36.2 15.57 L36.6 16.75 L36.91 17.95 L37.13 19.17 L37.25 20.41 L37.28 21.65 L37.19 23.13"/><g data-part="hands0"><path d="M21 12.16 V21.4 L27.16 24.92"/></g><g data-part="mark"><path class="liq" d="M36.5 29.5 V43.5 M29.5 36.5 H43.5"/></g>`,
  glyph: `<path class="b" d="M37.28 21.4 A16.28 16.28 0 0 1 21 37.68 A16.28 16.28 0 0 1 4.72 21.4 A16.28 16.28 0 0 1 21 5.12 A16.28 16.28 0 0 1 37.28 21.4 Z"/><g data-part="hands0"><path class="ko i" d="M21 12.16 V21.4 L27.16 24.92"/></g><path class="gap i" d="M36.5 29.5 V43.5"/><path class="gap i" d="M29.5 36.5 H43.5"/><g data-part="mark"><path class="i" d="M36.5 29.5 V43.5"/><path class="i" d="M29.5 36.5 H43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M37.28 21.4 A16.28 16.28 0 0 1 21 37.68 A16.28 16.28 0 0 1 4.72 21.4 A16.28 16.28 0 0 1 21 5.12 A16.28 16.28 0 0 1 37.28 21.4 Z" fill="#2FA8F0" stroke="#2FA8F0"/><g data-part="hands0"><path d="M21 12.16 V21.4 L27.16 24.92" fill="none" stroke="#fff"/></g><path d="M36.5 29.5 V43.5" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 29.5 V43.5" fill="none" stroke="#FFC83D"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#FFC83D"/></g></g></svg>`,
  parts: {hands0: null, mark: null},
  motion: [{verb: "spin", part: "hands0", pivot: [21, 21.4], style: "tick", step: 90, steps: 4, sfx: "touch"}, {verb: "spin", part: "mark", pivot: [36.5, 36.5], turns: 1, duration: 520, sfx: "add", delay: 150}],
};
