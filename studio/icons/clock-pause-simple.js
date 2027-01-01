// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "clock-pause-simple",
  label: "Clock pause simple",
  group: "Clocks & alarms",
  story: "Hands jump, bars press in",
  color: "#2FA8F0",
  accent: "#FF8F4A",
  body: "metal",
  size: 0.8,
  simple: "clock-pause",
  line: `<path class="s n" d="M25.84 36.94 L23.45 37.49 L21.49 37.67 L19.53 37.61 L17.1 37.21 L15.23 36.62 L13 35.58 L10.96 34.22 L9.15 32.56 L7.6 30.65 L6.36 28.53 L5.61 26.71 L4.99 24.33 L4.73 21.89 L4.79 19.93 L5.19 17.5 L5.78 15.63 L6.58 13.83 L7.6 12.15 L8.81 10.6 L10.2 9.21 L11.75 8 L13.87 6.76 L15.69 6.01 L17.58 5.48 L19.53 5.19 L21.49 5.13 L23.45 5.31 L25.37 5.72 L27.23 6.36 L29 7.22 L30.65 8.29 L32.51 9.89 L33.51 10.98 L34.67 12.56 L35.64 14.27 L36.39 16.09 L36.81 17.5 L37.16 19.44 L37.28 21.4 L37.16 23.36 L36.29 23.6 L32.77 23.63 L30.89 23.78 L30.01 24.09 L29.2 24.55 L28.43 25.06 L27.75 25.7 L26.68 27.23 L26.32 28.1 L26.11 29.03 L26 30.89 L26.1 36.24 Z"/><path d="M25.89 36.93 L24.69 37.26 L23.23 37.53 L21.99 37.65 L20.75 37.68 L19.27 37.59 L18.04 37.41 L16.83 37.14 L15.64 36.77 L14.48 36.32 L13.15 35.66 L12.08 35.02 L11.07 34.3 L9.94 33.34 L9.06 32.46 L8.25 31.52 L7.52 30.52 L6.86 29.47 L6.29 28.37 L5.71 26.99 L5.33 25.81 L5.04 24.61 L4.81 23.13 L4.72 21.65 L4.75 20.41 L4.87 19.17 L5.09 17.95 L5.47 16.51 L5.89 15.34 L6.39 14.21 L7.11 12.9 L7.8 11.87 L8.56 10.89 L9.4 9.98 L10.49 8.96 L11.47 8.2 L12.5 7.51 L13.59 6.91 L14.94 6.29 L16.11 5.87 L17.31 5.54 L18.53 5.31 L19.76 5.17 L21 5.12 L22.49 5.19 L23.72 5.35 L25.17 5.66 L26.36 6.03 L27.52 6.48 L28.63 7.02 L29.92 7.78 L30.93 8.5 L31.88 9.29 L32.77 10.15 L33.59 11.08 L34.48 12.28 L35.14 13.33 L35.71 14.43 L36.29 15.81 L36.67 16.99 L36.96 18.19 L37.16 19.42 L37.27 20.9 L37.26 22.14 L37.16 23.38"/><g data-part="hands0"><path d="M21 12.16 V21.4 L27.16 24.92"/></g><g data-part="mark"><path class="liq" d="M32.4 30 V43 M40.6 30 V43"/></g>`,
  glyph: `<path class="b" d="M37.28 21.4 A16.28 16.28 0 0 1 21 37.68 A16.28 16.28 0 0 1 4.72 21.4 A16.28 16.28 0 0 1 21 5.12 A16.28 16.28 0 0 1 37.28 21.4 Z"/><path class="gap b" d="M32.4 30 H40.6 V43 H32.4 Z"/><path class="gap i" d="M32.4 30 V43"/><path class="gap i" d="M40.6 30 V43"/><g data-part="hands0"><path class="ko i" d="M21 12.16 V21.4 L27.16 24.92"/></g><g data-part="mark"><path class="i" d="M32.4 30 V43"/><path class="i" d="M40.6 30 V43"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M37.28 21.4 A16.28 16.28 0 0 1 21 37.68 A16.28 16.28 0 0 1 4.72 21.4 A16.28 16.28 0 0 1 21 5.12 A16.28 16.28 0 0 1 37.28 21.4 Z" fill="#2FA8F0" stroke="#2FA8F0"/><path d="M32.4 30 H40.6 V43 H32.4 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M32.4 30 V43" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M40.6 30 V43" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="hands0"><path d="M21 12.16 V21.4 L27.16 24.92" fill="none" stroke="#fff"/></g><g data-part="mark"><path d="M32.4 30 V43" fill="none" stroke="#FF8F4A"/><path d="M40.6 30 V43" fill="none" stroke="#FF8F4A"/></g></g></svg>`,
  parts: {hands0: null, mark: null},
  motion: [{verb: "spin", part: "hands0", pivot: [21, 21.4], style: "tick", step: 90, steps: 4}, {part: "mark", verb: "press", depth: 1.8, beats: 2, sfx: "pause", delay: 150}],
};
