// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "folder-user-simple",
  label: "Folder user simple",
  group: "Folders",
  story: "Slides out and back",
  color: "#FFB431",
  accent: "#20C997",
  body: "paper",
  size: 1.2,
  simple: "folder-user",
  line: `<g data-part="front"><path class="s n" d="M24.5 38 L8.53 37.98 L7.61 37.78 L6.35 37.14 L5.66 36.51 L5.1 35.75 L4.72 34.89 L4.5 33.5 L4.5 11 L4.72 9.61 L5.1 8.75 L5.66 7.99 L6.75 7.1 L7.61 6.72 L8.53 6.52 L16.3 6.5 L17.22 6.6 L18.52 7.08 L19.6 7.94 L22.7 12 L36.97 12.02 L37.89 12.22 L38.75 12.6 L39.51 13.16 L40.14 13.85 L40.78 15.11 L40.98 16.03 L41 22.5 L37.59 21.69 L35.24 21.71 L34.09 21.96 L31.91 22.74 L30.88 23.26 L29.96 23.94 L28.4 25.58 L27.2 27.4 L26.77 28.39 L26.45 29.38 L26.18 31.41 L26.14 32.38 L26.41 34.25 L26.62 35.11 L26.4 35.94 L25.46 36.88 Z"/><path d="M24.5 38 L8.51 37.97 L7.56 37.76 L6.68 37.36 L6.09 36.93 L5.73 36.59 L5.14 35.82 L4.82 35.17 L4.66 34.7 L4.53 33.99 L4.5 33.5 L4.51 10.76 L4.66 9.8 L4.92 9.11 L5.28 8.47 L5.91 7.73 L6.47 7.28 L7.11 6.92 L7.8 6.66 L8.51 6.53 L16.3 6.5 L17.03 6.56 L17.51 6.67 L18.2 6.92 L18.84 7.29 L19.41 7.75 L19.9 8.3 L22.7 12 L36.5 12 L37.23 12.06 L38.17 12.32 L38.82 12.64 L39.22 12.92 L39.93 13.59 L40.48 14.39 L40.84 15.3 L40.97 16.01 L41 16.5 L41 22.5"/></g><g data-part="mark"><path class="s ac" d="M40.5 32 A4 4 0 0 1 36.5 36 A4 4 0 0 1 32.5 32 A4 4 0 0 1 36.5 28 A4 4 0 0 1 40.5 32 Z"/><path class="liq" d="M29 43.5 C29.6 40.4 32.6 39 36.5 39 S43.4 40.4 44 43.5"/></g>`,
  glyph: `<g data-part="front"><path class="b" d="M4.5 33.5V11A4.5 4.5 0 0 1 9 6.5h7.3a4.5 4.5 0 0 1 3.6 1.8l2.8 3.7h13.8A4.5 4.5 0 0 1 41 16.5V33.5a4.5 4.5 0 0 1-4.5 4.5h-27.5A4.5 4.5 0 0 1 4.5 33.5Z"/></g><path class="gap b" d="M40.5 32 A4 4 0 0 1 36.5 36 A4 4 0 0 1 32.5 32 A4 4 0 0 1 36.5 28 A4 4 0 0 1 40.5 32 Z"/><path class="gap i" d="M29 43.5 C29.6 40.4 32.6 39 36.5 39 S43.4 40.4 44 43.5"/><g data-part="mark"><path class="i" d="M40.5 32 A4 4 0 0 1 36.5 36 A4 4 0 0 1 32.5 32 A4 4 0 0 1 36.5 28 A4 4 0 0 1 40.5 32 Z"/><path class="i" d="M29 43.5 C29.6 40.4 32.6 39 36.5 39 S43.4 40.4 44 43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="front"><path d="M4.5 33.5V11A4.5 4.5 0 0 1 9 6.5h7.3a4.5 4.5 0 0 1 3.6 1.8l2.8 3.7h13.8A4.5 4.5 0 0 1 41 16.5V33.5a4.5 4.5 0 0 1-4.5 4.5h-27.5A4.5 4.5 0 0 1 4.5 33.5Z" fill="#FFB431" stroke="#FFB431"/></g><path d="M40.5 32 A4 4 0 0 1 36.5 36 A4 4 0 0 1 32.5 32 A4 4 0 0 1 36.5 28 A4 4 0 0 1 40.5 32 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M29 43.5 C29.6 40.4 32.6 39 36.5 39 S43.4 40.4 44 43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M40.5 32 A4 4 0 0 1 36.5 36 A4 4 0 0 1 32.5 32 A4 4 0 0 1 36.5 28 A4 4 0 0 1 40.5 32 Z" fill="none" stroke="#20C997"/><path d="M29 43.5 C29.6 40.4 32.6 39 36.5 39 S43.4 40.4 44 43.5" fill="none" stroke="#20C997"/></g></g></svg>`,
  parts: {front: null, mark: null},
  motion: [{verb: "slide", part: "front", by: [0, -2], hold: 60, material: "paper", sfx: "greet"}],
};
