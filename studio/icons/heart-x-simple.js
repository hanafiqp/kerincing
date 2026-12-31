// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "heart-x-simple",
  label: "Heart x simple",
  group: "Interface",
  story: "Heart beats, x shakes no",
  color: "#FF4D7D",
  accent: "#FFC83D",
  body: "creature",
  size: 0.6,
  simple: "heart-x",
  line: `<g data-part="heart"><path class="s n" d="M24.95 32.54 L21 36.36 L7.36 23.16 L6.4 22.03 L5.64 20.76 L5.26 19.85 L4.89 18.42 L4.76 16.94 L4.81 15.96 L5.09 14.5 L5.62 13.12 L6.09 12.25 L6.66 11.44 L7.32 10.71 L8.44 9.75 L9.72 8.99 L10.63 8.61 L12.06 8.23 L13.04 8.12 L14.52 8.15 L15.49 8.32 L16.44 8.59 L17.36 8.96 L18.22 9.44 L19.03 10 L21 11.9 L22.59 10.33 L23.36 9.72 L24.2 9.2 L25.55 8.6 L26.5 8.33 L27.48 8.16 L28.46 8.11 L29.45 8.17 L30.42 8.34 L31.37 8.61 L32.28 9 L33.14 9.48 L33.95 10.05 L34.68 10.71 L35.63 11.84 L36.38 13.12 L36.75 14.03 L37.12 15.47 L37.24 16.94 L37.18 17.93 L37.01 18.9 L36.56 20.31 L36.13 21.2 L35.3 22.43 L34.64 23.16 L32.48 25.22 L31.44 25.1 L29.95 25.32 L28.11 26.12 L27.29 26.7 L26.93 27.05 L26.59 27.41 L26.01 28.24 L25.4 29.62 L25.18 30.6 L25.14 32.12 Z"/><path d="M25.13 32.37 L21 36.36 L7.36 23.16 L6.69 22.42 L6.25 21.82 L5.86 21.18 L5.43 20.28 L5.17 19.58 L4.98 18.86 L4.81 17.87 L4.76 17.13 L4.77 16.38 L4.89 15.39 L5.05 14.66 L5.27 13.95 L5.55 13.25 L5.89 12.59 L6.43 11.75 L6.89 11.16 L7.4 10.62 L7.96 10.12 L8.76 9.53 L9.41 9.15 L10.08 8.82 L10.78 8.56 L11.74 8.29 L12.48 8.17 L13.22 8.11 L14.47 8.15 L15.45 8.31 L16.41 8.58 L17.33 8.95 L18.21 9.43 L19.02 10 L19.59 10.49 L21 11.9 L22.59 10.33 L23.58 9.57 L24.44 9.07 L25.12 8.76 L25.82 8.51 L26.55 8.32 L27.28 8.19 L28.28 8.11 L29.02 8.13 L29.77 8.21 L30.74 8.42 L31.45 8.64 L32.14 8.93 L32.81 9.27 L33.64 9.82 L34.59 10.62 L35.26 11.36 L35.98 12.38 L36.44 13.26 L36.88 14.42 L37.15 15.64 L37.24 16.88 L37.19 17.88 L36.96 19.1 L36.66 20.05 L36.14 21.18 L35.61 22.02 L34.98 22.8 L32.67 25.07"/></g><g data-part="mark"><path class="liq" d="M31.5 31.5 L42 42 M42 31.5 L31.5 42"/></g>`,
  glyph: `<g data-part="heart"><path class="b" d="M21 36.36 L7.36 23.16 a8.8 8.8 0 0 1 12.41 -12.5 L21 11.9 l1.23 -1.23 A8.8 8.8 0 0 1 34.64 23.16 Z"/></g><path class="gap i" d="M31.5 31.5 L42 42"/><path class="gap i" d="M42 31.5 L31.5 42"/><g data-part="mark"><path class="i" d="M31.5 31.5 L42 42"/><path class="i" d="M42 31.5 L31.5 42"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="heart"><path d="M21 36.36 L7.36 23.16 a8.8 8.8 0 0 1 12.41 -12.5 L21 11.9 l1.23 -1.23 A8.8 8.8 0 0 1 34.64 23.16 Z" fill="#FF4D7D" stroke="#FF4D7D"/></g><path d="M31.5 31.5 L42 42" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M31.5 31.5 L42 42" fill="none" stroke="#FFC83D"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#FFC83D"/></g></g></svg>`,
  parts: {heart: null, mark: null},
  motion: [{verb: "pop", part: "heart", scale: 1.12, tone: "beat", beats: 2, gap: 190}, {verb: "ring", part: "mark", pivot: [36.5, 36.5], style: "rattle", amp: 16, cycles: 3, tone: "none", sfx: "deny", delay: 150}],
};
