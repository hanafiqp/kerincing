// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "message-circle-reply-simple",
  label: "Message circle reply simple",
  group: "Round messages",
  story: "Bubble pops, arrow darts",
  color: "#16B8C4",
  body: "ui",
  size: 0.9,
  simple: "message-circle-reply",
  line: `<g data-part="face1"><path class="s n" d="M22.81 37.98 L20.82 37.95 L18.37 37.58 L16 36.84 L14.2 36 L5.8 38.5 L8 30.4 L7.25 29.1 L6.44 27.28 L5.86 25.38 L5.5 23.41 L5.39 21.42 L5.52 19.43 L5.78 17.96 L6.32 16.04 L7.1 14.2 L8.37 12.05 L9.6 10.49 L11.4 8.76 L13.44 7.33 L15.21 6.41 L17.08 5.72 L19.02 5.25 L21 5.02 L23.49 5.06 L25.94 5.46 L27.84 6.04 L29.65 6.84 L31.77 8.15 L33.3 9.41 L34.99 11.23 L35.86 12.44 L36.85 14.16 L37.45 15.52 L38.06 17.41 L38.43 19.36 L38.56 20.85 L38.55 22.34 L38.33 24.31 L37.44 24.42 L36.56 24.2 L34.76 24.16 L33.88 24.34 L33.03 24.67 L32.23 25.06 L31.5 25.6 L29.59 27.38 L27.28 29.79 L25.97 31 L24.63 32.38 L24.07 33.19 L23.33 35.01 L23.16 35.98 L23.16 36.96 Z"/><path d="M23.09 37.97 L21.85 38 L20.85 37.95 L19.61 37.82 L18.39 37.58 L17.18 37.26 L16.24 36.93 L15.32 36.55 L14.2 36 L5.8 38.5 L8 30.4 L7.25 29.1 L6.62 27.75 L6.12 26.34 L5.75 24.89 L5.5 23.41 L5.39 21.67 L5.45 20.17 L5.63 18.69 L5.96 17.23 L6.32 16.04 L6.88 14.65 L7.57 13.32 L8.37 12.05 L9.12 11.06 L9.94 10.12 L11.02 9.09 L11.99 8.3 L13.02 7.59 L14.09 6.96 L15.21 6.41 L16.37 5.95 L17.8 5.52 L19.02 5.25 L20.26 5.08 L21.5 5 L23 5.03 L24.24 5.14 L25.47 5.35 L26.92 5.73 L28.09 6.14 L29.24 6.64 L30.34 7.22 L31.39 7.88 L32.4 8.63 L33.34 9.44 L34.22 10.33 L35.03 11.28 L35.76 12.28 L36.54 13.56 L37.1 14.68 L37.57 15.83 L37.95 17.02 L38.25 18.23 L38.45 19.46 L38.55 20.7 L38.56 22.2 L38.46 23.44 L38.27 24.67"/></g><g data-part="mark"><path d="M44 36.5 H29.5 M35.5 30.5 L29.5 36.5 L35.5 42.5"/></g>`,
  glyph: `<g data-part="face1"><path class="b" d="M22 5 A16.5 16.5 0 1 1 14.2 36 L5.8 38.5 L8 30.4 A16.5 16.5 0 0 1 22 5 Z"/></g><path class="gap i" d="M44 36.5 H29.5"/><path class="gap i" d="M35.5 30.5 L29.5 36.5 L35.5 42.5"/><g data-part="mark"><path class="i" d="M44 36.5 H29.5"/><path class="i" d="M35.5 30.5 L29.5 36.5 L35.5 42.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="face1"><path d="M22 5 A16.5 16.5 0 1 1 14.2 36 L5.8 38.5 L8 30.4 A16.5 16.5 0 0 1 22 5 Z" fill="#16B8C4" stroke="#16B8C4"/></g><path d="M44 36.5 H29.5" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M35.5 30.5 L29.5 36.5 L35.5 42.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M44 36.5 H29.5" fill="none" stroke="#16B8C4"/><path d="M35.5 30.5 L29.5 36.5 L35.5 42.5" fill="none" stroke="#16B8C4"/></g></g></svg>`,
  parts: {face1: null, mark: null},
  motion: [{verb: "pop", part: "face1", scale: 1.1, origin: "10% 95%", sfx: "pop"}, {part: "mark", verb: "slide", by: [-5, 0], hold: 70, sfx: "glide", delay: 150}],
};
