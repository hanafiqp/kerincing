// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "clock-arrow-up-simple",
  label: "Clock arrow up simple",
  group: "Basic places & time",
  story: "Hands jump, arrow darts",
  color: "#2FA8F0",
  accent: "#2FC274",
  body: "metal",
  size: 0.8,
  simple: "clock-arrow-up",
  line: `<path class="s n" d="M23.93 37.41 L21.98 37.65 L19.53 37.61 L17.58 37.32 L15.69 36.79 L13.87 36.04 L11.75 34.8 L10.2 33.59 L8.81 32.2 L7.6 30.65 L6.36 28.53 L5.61 26.71 L5.08 24.82 L4.75 22.38 L4.75 20.42 L4.99 18.47 L5.46 16.56 L6.15 14.72 L7.07 12.98 L8.49 10.98 L9.84 9.55 L11.35 8.29 L13 7.22 L14.77 6.36 L17.1 5.59 L19.53 5.19 L21.49 5.13 L23.45 5.31 L25.37 5.72 L27.68 6.55 L29.42 7.47 L31.42 8.89 L32.85 10.24 L34.11 11.75 L34.93 12.98 L35.85 14.72 L36.39 16.09 L36.81 17.5 L37.16 19.44 L37.27 20.91 L37.21 22.87 L36.29 23.15 L34.5 23.5 L32.86 24.27 L32.14 24.82 L29.77 27.3 L25.87 31.17 L24.85 32.51 L24.29 34.08 L24.14 34.9 L24.2 36.57 Z"/><path d="M24.21 37.36 L22.98 37.56 L21.74 37.66 L20.5 37.67 L19.27 37.59 L17.79 37.36 L16.59 37.07 L15.41 36.69 L14.26 36.22 L13.15 35.66 L12.08 35.02 L11.07 34.3 L10.12 33.51 L9.23 32.65 L8.41 31.72 L7.52 30.52 L6.86 29.47 L6.29 28.37 L5.71 26.99 L5.33 25.81 L5.04 24.61 L4.84 23.38 L4.74 22.14 L4.73 20.9 L4.81 19.67 L4.99 18.44 L5.26 17.23 L5.63 16.04 L6.08 14.88 L6.74 13.55 L7.38 12.48 L8.1 11.47 L8.89 10.52 L9.75 9.63 L10.68 8.81 L11.67 8.06 L12.72 7.38 L13.81 6.79 L14.94 6.29 L16.11 5.87 L17.55 5.49 L18.77 5.27 L20.01 5.15 L21.25 5.12 L22.49 5.19 L23.72 5.35 L25.17 5.66 L26.36 6.03 L27.52 6.48 L28.63 7.02 L29.71 7.64 L30.73 8.35 L31.7 9.13 L32.6 9.98 L33.44 10.89 L34.2 11.87 L35.02 13.12 L35.61 14.21 L36.11 15.34 L36.6 16.75 L36.91 17.95 L37.13 19.17 L37.25 20.41 L37.28 21.65 L37.19 23.13"/><g data-part="hands0"><path d="M21 12.16 V21.4 L27.16 24.92"/></g><g data-part="mark"><path class="liq" d="M36.5 44 V30 M30.5 35.5 L36.5 29.5 L42.5 35.5"/></g>`,
  glyph: `<path class="b" d="M37.28 21.4 A16.28 16.28 0 0 1 21 37.68 A16.28 16.28 0 0 1 4.72 21.4 A16.28 16.28 0 0 1 21 5.12 A16.28 16.28 0 0 1 37.28 21.4 Z"/><path class="gap i" d="M36.5 44 V30"/><path class="gap i" d="M30.5 35.5 L36.5 29.5 L42.5 35.5"/><g data-part="hands0"><path class="ko i" d="M21 12.16 V21.4 L27.16 24.92"/></g><g data-part="mark"><path class="i" d="M36.5 44 V30"/><path class="i" d="M30.5 35.5 L36.5 29.5 L42.5 35.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M37.28 21.4 A16.28 16.28 0 0 1 21 37.68 A16.28 16.28 0 0 1 4.72 21.4 A16.28 16.28 0 0 1 21 5.12 A16.28 16.28 0 0 1 37.28 21.4 Z" fill="#2FA8F0" stroke="#2FA8F0"/><path d="M36.5 44 V30" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M30.5 35.5 L36.5 29.5 L42.5 35.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="hands0"><path d="M21 12.16 V21.4 L27.16 24.92" fill="none" stroke="#fff"/></g><g data-part="mark"><path d="M36.5 44 V30" fill="none" stroke="#2FC274"/><path d="M30.5 35.5 L36.5 29.5 L42.5 35.5" fill="none" stroke="#2FC274"/></g></g></svg>`,
  parts: {hands0: null, mark: null},
  motion: [{verb: "spin", part: "hands0", pivot: [21, 21.4], style: "tick", step: 90, steps: 4, sfx: "touch"}, {part: "mark", verb: "slide", by: [0, -3.4], hold: 70, sfx: "rise", delay: 150}],
};
