// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "inbox-tray-star-simple",
  label: "Inbox tray star simple",
  group: "Desk & paper actions",
  story: "Tray fills, star twirls",
  color: "#F783AC",
  accent: "#FFC83D",
  body: "paper",
  size: 0.6,
  simple: "inbox-tray-star",
  line: `<g data-part="base"><path class="s n" d="M21.99 36.36 L8.63 36.33 L8.14 36.25 L7.21 35.92 L6.38 35.4 L5.68 34.7 L5.16 33.87 L4.97 33.41 L4.75 32.45 L4.72 23.6 L10.09 9.26 L10.29 8.82 L10.82 8.02 L11.15 7.66 L11.92 7.08 L12.79 6.67 L13.26 6.54 L14.22 6.44 L27.78 6.44 L28.74 6.54 L29.21 6.67 L30.08 7.08 L30.85 7.66 L31.18 8.02 L31.71 8.82 L31.91 9.26 L36.59 21.75 L35.7 22.32 L33.98 22.73 L33.2 23.21 L31.79 24.29 L30.8 25.86 L30.05 27.39 L29.56 27.89 L26.87 28.33 L25.98 28.66 L24.4 29.66 L23.73 30.31 L22.7 31.85 L22.25 33.62 L22.11 34.53 L22.22 35.46 Z"/><path d="M22.24 36.36 L9.12 36.36 L8.38 36.3 L7.44 36.03 L6.99 35.81 L6.38 35.4 L5.68 34.7 L5.27 34.09 L5.05 33.64 L4.83 32.94 L4.73 32.21 L4.72 23.6 L10.09 9.26 L10.53 8.4 L11.15 7.66 L11.72 7.21 L12.35 6.85 L13.26 6.54 L13.98 6.45 L28.02 6.45 L28.97 6.6 L29.87 6.96 L30.48 7.35 L31.02 7.83 L31.47 8.4 L31.82 9.04 L36.67 21.98 M4.72 23.6 L13.52 23.6 L16.6 28.88 L25.4 28.88 L28.48 23.6 L32.39 23.6"/><path d="M16.16 16.12 H25.84"/></g><g data-part="mark"><path class="s ac" d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M4.72 23.6 L10.09 9.26 A4.4 4.4 0 0 1 14.22 6.44 H27.78 A4.4 4.4 0 0 1 31.91 9.26 L37.28 23.6 V31.96 A4.4 4.4 0 0 1 32.88 36.36 H9.12 A4.4 4.4 0 0 1 4.72 31.96 Z"/><path class="ko i" d="M4.72 23.6 H13.52 L16.6 28.88 H25.4 L28.48 23.6 H37.28"/><path class="ko i" d="M16.16 16.12 H25.84"/></g><path class="gap b" d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z"/><g data-part="mark"><path class="i" d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M4.72 23.6 L10.09 9.26 A4.4 4.4 0 0 1 14.22 6.44 H27.78 A4.4 4.4 0 0 1 31.91 9.26 L37.28 23.6 V31.96 A4.4 4.4 0 0 1 32.88 36.36 H9.12 A4.4 4.4 0 0 1 4.72 31.96 Z" fill="#F783AC" stroke="#F783AC"/><path d="M4.72 23.6 H13.52 L16.6 28.88 H25.4 L28.48 23.6 H37.28" fill="none" stroke="#fff"/><path d="M16.16 16.12 H25.84" fill="none" stroke="#fff"/></g><path d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z" fill="none" stroke="#FFC83D"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "slide", by: [0, 2], hold: 50, sfx: "rustle", part: "base"}, {verb: "spin", part: "mark", pivot: [36.5, 36.5], turns: 1, duration: 700, sfx: "sparkle", delay: 150}],
};
