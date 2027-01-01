// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "message-user-simple",
  label: "Message user simple",
  group: "Messages",
  story: "Pops",
  color: "#8B6CFF",
  body: "ui",
  size: 1,
  simple: "message-user",
  line: `<g data-part="bubble"><path class="s n" d="M26 33 L21 33 L12 39.5 L12 33 L10.51 32.84 L9.55 32.56 L8.65 32.14 L7.42 31.29 L6.71 30.58 L6.11 29.78 L5.63 28.91 L5.16 27.49 L5 26 L5 12 L5.16 10.51 L5.44 9.55 L5.86 8.65 L6.4 7.81 L7.05 7.05 L8.22 6.11 L9.09 5.63 L10.03 5.28 L11 5.07 L12 5 L32.5 5.02 L33.49 5.16 L34.91 5.63 L36.19 6.4 L36.95 7.05 L37.6 7.81 L38.14 8.65 L38.72 10.03 L38.93 11 L39 12 L39 21.5 L38.11 21.74 L35.59 21.68 L34.76 21.76 L33.95 21.99 L32.36 22.48 L31.61 22.84 L30.89 23.25 L29.6 24.26 L28.47 25.4 L28 26.05 L26.88 28.08 L26.16 30.95 L26.14 32.37 Z"/><path d="M26 33 L21 33 L12 39.5 L12 33 L10.76 32.89 L9.55 32.56 L8.43 32.02 L7.42 31.29 L6.55 30.39 L5.86 29.35 L5.36 28.21 L5.07 27 L5 26 L5 12 L5.04 11.25 L5.28 10.03 L5.74 8.87 L6.11 8.22 L6.55 7.61 L7.42 6.71 L8.22 6.11 L9.32 5.53 L10.51 5.16 L11.75 5 L32.25 5 L33.49 5.16 L34.21 5.36 L34.91 5.63 L35.57 5.98 L36.19 6.4 L36.77 6.88 L37.29 7.42 L37.75 8.01 L38.14 8.65 L38.47 9.32 L38.78 10.27 L38.93 11 L39 11.75 L39 21.75"/></g><g data-part="mark"><path class="s ac" d="M40.5 32 A4 4 0 0 1 36.5 36 A4 4 0 0 1 32.5 32 A4 4 0 0 1 36.5 28 A4 4 0 0 1 40.5 32 Z"/><path d="M29 43.5 C29.6 40.4 32.6 39 36.5 39 S43.4 40.4 44 43.5"/></g>`,
  glyph: `<g data-part="bubble"><path class="b" d="M12 5 H32 A7 7 0 0 1 39 12 V26 A7 7 0 0 1 32 33 H21 L12 39.5 V33 H12 A7 7 0 0 1 5 26 V12 A7 7 0 0 1 12 5 Z"/></g><path class="gap b" d="M40.5 32 A4 4 0 0 1 36.5 36 A4 4 0 0 1 32.5 32 A4 4 0 0 1 36.5 28 A4 4 0 0 1 40.5 32 Z"/><path class="gap i" d="M29 43.5 C29.6 40.4 32.6 39 36.5 39 S43.4 40.4 44 43.5"/><g data-part="mark"><path class="i" d="M40.5 32 A4 4 0 0 1 36.5 36 A4 4 0 0 1 32.5 32 A4 4 0 0 1 36.5 28 A4 4 0 0 1 40.5 32 Z"/><path class="i" d="M29 43.5 C29.6 40.4 32.6 39 36.5 39 S43.4 40.4 44 43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="bubble"><path d="M12 5 H32 A7 7 0 0 1 39 12 V26 A7 7 0 0 1 32 33 H21 L12 39.5 V33 H12 A7 7 0 0 1 5 26 V12 A7 7 0 0 1 12 5 Z" fill="#8B6CFF" stroke="#8B6CFF"/></g><path d="M40.5 32 A4 4 0 0 1 36.5 36 A4 4 0 0 1 32.5 32 A4 4 0 0 1 36.5 28 A4 4 0 0 1 40.5 32 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M29 43.5 C29.6 40.4 32.6 39 36.5 39 S43.4 40.4 44 43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M40.5 32 A4 4 0 0 1 36.5 36 A4 4 0 0 1 32.5 32 A4 4 0 0 1 36.5 28 A4 4 0 0 1 40.5 32 Z" fill="none" stroke="#8B6CFF"/><path d="M29 43.5 C29.6 40.4 32.6 39 36.5 39 S43.4 40.4 44 43.5" fill="none" stroke="#8B6CFF"/></g></g></svg>`,
  parts: {bubble: null, mark: null},
  motion: [{verb: "pop", part: "bubble", scale: 1.1, origin: "20% 100%", sfx: "pop"}],
};
