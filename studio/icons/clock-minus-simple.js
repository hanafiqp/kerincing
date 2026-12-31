// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "clock-minus-simple",
  label: "Clock minus simple",
  group: "Basic places & time",
  story: "Hands jump, minus slides",
  color: "#2FA8F0",
  accent: "#FF8F4A",
  body: "metal",
  size: 0.8,
  simple: "clock-minus",
  line: `<path class="s n" d="M22.96 37.56 L21 37.68 L19.04 37.56 L17.1 37.21 L15.23 36.62 L13.43 35.82 L11.75 34.8 L9.84 33.25 L8.49 31.82 L7.33 30.24 L6.36 28.53 L5.61 26.71 L4.99 24.33 L4.75 22.38 L4.75 20.42 L4.99 18.47 L5.46 16.56 L6.15 14.72 L7.07 12.98 L8.49 10.98 L9.84 9.55 L11.75 8 L13.43 6.98 L15.69 6.01 L17.58 5.48 L20.02 5.15 L21.98 5.15 L23.93 5.39 L26.31 6.01 L28.57 6.98 L30.25 8 L31.8 9.21 L33.19 10.6 L34.4 12.15 L35.64 14.27 L36.54 16.56 L37.01 18.47 L37.27 20.91 L37.21 22.87 L36.81 25.3 L36.22 27.17 L35.42 28.97 L34.93 29.82 L34.63 30.17 L29.18 30.13 L27.68 30.44 L26.93 30.69 L25.6 31.47 L24.54 32.55 L23.45 34.54 L23.26 35.28 L23.2 36.79 Z"/><path d="M22.98 37.56 L21.74 37.66 L20.26 37.66 L18.77 37.53 L17.55 37.31 L16.11 36.93 L14.94 36.51 L13.59 35.89 L12.5 35.29 L11.47 34.6 L10.3 33.67 L9.4 32.82 L8.41 31.72 L7.52 30.52 L6.86 29.47 L6.29 28.37 L5.71 26.99 L5.33 25.81 L4.99 24.36 L4.79 22.89 L4.72 21.65 L4.77 20.16 L4.91 18.93 L5.2 17.47 L5.63 16.04 L6.08 14.88 L6.74 13.55 L7.52 12.28 L8.25 11.28 L9.06 10.34 L10.12 9.29 L11.07 8.5 L12.29 7.64 L13.59 6.91 L14.71 6.38 L16.11 5.87 L17.31 5.54 L18.77 5.27 L20.01 5.15 L21.25 5.12 L22.73 5.21 L24.21 5.44 L25.41 5.73 L26.59 6.11 L27.97 6.69 L29.28 7.38 L30.33 8.06 L31.51 8.96 L32.42 9.8 L33.44 10.89 L34.2 11.87 L35.02 13.12 L35.61 14.21 L36.11 15.34 L36.6 16.75 L36.91 17.95 L37.16 19.42 L37.27 20.9 L37.26 22.14 L37.16 23.38 L36.91 24.85 L36.6 26.05 L36.11 27.46 L35.61 28.59 L34.89 29.9"/><g data-part="hands0"><path d="M21 12.16 V21.4 L27.16 24.92"/></g><g data-part="mark"><path class="liq" d="M29.5 36.5 H43.5"/></g>`,
  glyph: `<path class="b" d="M37.28 21.4 A16.28 16.28 0 0 1 21 37.68 A16.28 16.28 0 0 1 4.72 21.4 A16.28 16.28 0 0 1 21 5.12 A16.28 16.28 0 0 1 37.28 21.4 Z"/><path class="gap i" d="M29.5 36.5 H43.5"/><g data-part="hands0"><path class="ko i" d="M21 12.16 V21.4 L27.16 24.92"/></g><g data-part="mark"><path class="i" d="M29.5 36.5 H43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M37.28 21.4 A16.28 16.28 0 0 1 21 37.68 A16.28 16.28 0 0 1 4.72 21.4 A16.28 16.28 0 0 1 21 5.12 A16.28 16.28 0 0 1 37.28 21.4 Z" fill="#2FA8F0" stroke="#2FA8F0"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="hands0"><path d="M21 12.16 V21.4 L27.16 24.92" fill="none" stroke="#fff"/></g><g data-part="mark"><path d="M29.5 36.5 H43.5" fill="none" stroke="#FF8F4A"/></g></g></svg>`,
  parts: {hands0: null, mark: null},
  motion: [{verb: "spin", part: "hands0", pivot: [21, 21.4], style: "tick", step: 90, steps: 4, sfx: "touch"}, {verb: "slide", part: "mark", by: [-4, 0], hold: 90, sfx: "remove", delay: 150}],
};
