// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "message-circle-x-simple",
  label: "Message circle x simple",
  group: "Round messages",
  story: "Bubble pops, x shakes no",
  color: "#5B7CFF",
  body: "ui",
  size: 0.9,
  simple: "message-circle-x",
  line: `<g data-part="face1"><path class="s n" d="M27.19 37.19 L25.76 37.58 L24.29 37.85 L22.81 37.98 L20.82 37.95 L19.34 37.77 L17.41 37.33 L15.54 36.65 L14.2 36 L5.8 38.5 L8 30.4 L6.82 28.21 L5.98 25.86 L5.65 24.4 L5.45 22.92 L5.43 20.42 L5.68 18.44 L6.17 16.51 L6.88 14.65 L7.57 13.32 L8.66 11.65 L9.94 10.12 L11.4 8.76 L13.02 7.59 L14.76 6.62 L16.61 5.87 L18.53 5.35 L20.5 5.06 L22.5 5.01 L24.48 5.18 L26.42 5.58 L28.3 6.22 L30.09 7.08 L31.77 8.15 L33.3 9.41 L34.67 10.84 L35.86 12.44 L36.85 14.16 L37.63 15.99 L38.18 17.9 L38.49 19.86 L38.57 21.84 L38.41 23.82 L38.01 25.77 L37.73 26.72 L37.02 27.45 L36.37 27.36 L35.66 26.71 L34.85 26.12 L33.95 25.6 L32.08 25.15 L31.12 25.14 L29.26 25.52 L27.66 26.5 L26.91 27.08 L25.84 28.63 L25.48 29.5 L25.14 31.36 L25.17 32.32 L25.37 33.27 L26.19 35.04 L27.55 36.54 Z"/><path d="M27.25 37.17 L25.81 37.57 L24.09 37.88 L22.35 38 L20.6 37.93 L18.88 37.69 L17.18 37.26 L15.78 36.75 L14.2 36 L5.8 38.5 L8 30.4 L7.25 29.1 L6.62 27.75 L6.12 26.34 L5.75 24.89 L5.5 23.41 L5.4 21.92 L5.43 20.42 L5.59 18.94 L5.83 17.71 L6.17 16.51 L6.68 15.11 L7.21 13.98 L7.82 12.89 L8.51 11.85 L9.28 10.87 L10.12 9.94 L11.21 8.92 L12.19 8.15 L13.44 7.33 L14.54 6.73 L15.9 6.13 L17.08 5.72 L18.29 5.4 L19.76 5.14 L21.25 5.01 L22.75 5.01 L24.24 5.14 L25.47 5.35 L26.92 5.73 L28.09 6.14 L29.46 6.75 L30.55 7.35 L31.8 8.17 L32.97 9.11 L33.87 9.97 L34.87 11.08 L35.76 12.28 L36.42 13.34 L37.1 14.68 L37.57 15.83 L37.95 17.02 L38.29 18.47 L38.5 19.96 L38.57 21.2 L38.53 22.7 L38.39 23.94 L38.1 25.4 L37.76 26.6"/></g><g data-part="mark"><path d="M31.5 31.5 L42 42 M42 31.5 L31.5 42"/></g>`,
  glyph: `<g data-part="face1"><path class="b" d="M22 5 A16.5 16.5 0 1 1 14.2 36 L5.8 38.5 L8 30.4 A16.5 16.5 0 0 1 22 5 Z"/></g><path class="gap i" d="M31.5 31.5 L42 42"/><path class="gap i" d="M42 31.5 L31.5 42"/><g data-part="mark"><path class="i" d="M31.5 31.5 L42 42"/><path class="i" d="M42 31.5 L31.5 42"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="face1"><path d="M22 5 A16.5 16.5 0 1 1 14.2 36 L5.8 38.5 L8 30.4 A16.5 16.5 0 0 1 22 5 Z" fill="#5B7CFF" stroke="#5B7CFF"/></g><path d="M31.5 31.5 L42 42" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M31.5 31.5 L42 42" fill="none" stroke="#5B7CFF"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#5B7CFF"/></g></g></svg>`,
  parts: {face1: null, mark: null},
  motion: [{verb: "pop", part: "face1", scale: 1.1, origin: "10% 95%", sfx: "pop"}, {verb: "ring", part: "mark", pivot: [36.5, 36.5], style: "rattle", amp: 16, cycles: 3, tone: "none", sfx: "deny", delay: 150}],
};
