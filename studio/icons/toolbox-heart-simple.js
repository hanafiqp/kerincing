// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "toolbox-heart-simple",
  label: "Toolbox heart simple",
  group: "Tool actions",
  story: "Tools rattle, heart beats",
  color: "#F2453D",
  accent: "#FFC83D",
  body: "metal",
  size: 1,
  simple: "toolbox-heart",
  line: `<g data-part="base"><path class="s n" d="M37.72 24.54 L37.72 24.04 L4.28 24.04 L4.28 31.96 L4.39 32.94 L4.53 33.41 L4.72 33.87 L5.24 34.7 L5.94 35.4 L6.77 35.92 L7.23 36.11 L7.7 36.25 L8.68 36.36 L22.97 36.36 L23.15 33.76 L23.32 32.9 L23.93 31.24 L24.75 29.66 L25.27 28.93 L25.84 28.24 L27.16 27.06 L27.91 26.57 L29.46 25.75 L30.26 25.42 L31.94 25.02 L34.47 24.88 L35.29 24.98 L36.09 25.23 L36.87 25.23 Z"/><path class="s" d="M4.28 24.04 V18.76 A4.4 4.4 0 0 1 8.68 14.36 H33.32 A4.4 4.4 0 0 1 37.72 18.76 V24.04 Z"/><path d="M13.96 14.36 V9.96 A3.52 3.52 0 0 1 17.48 6.44 H24.52 A3.52 3.52 0 0 1 28.04 9.96 V14.36"/><path d="M13.52 21.4 V27.56"/><path d="M28.48 21.4 L28.48 26.08"/><path d="M37.72 24.78 L37.72 24.04 L4.28 24.04 L4.28 31.96 L4.34 32.7 L4.53 33.41 L4.95 34.3 L5.57 35.07 L6.34 35.69 L7.23 36.11 L7.94 36.3 L8.43 36.35 L22.87 36.36"/></g><g data-part="mark"><path class="s ac" d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M4.28 24.04 V31.96 A4.4 4.4 0 0 0 8.68 36.36 H33.32 A4.4 4.4 0 0 0 37.72 31.96 V24.04 Z"/><path class="gap b" d="M4.28 24.04 V18.76 A4.4 4.4 0 0 1 8.68 14.36 H33.32 A4.4 4.4 0 0 1 37.72 18.76 V24.04 Z"/><path class="b" d="M4.28 24.04 V18.76 A4.4 4.4 0 0 1 8.68 14.36 H33.32 A4.4 4.4 0 0 1 37.72 18.76 V24.04 Z"/><path class="i" d="M13.96 14.36 V9.96 A3.52 3.52 0 0 1 17.48 6.44 H24.52 A3.52 3.52 0 0 1 28.04 9.96 V14.36"/><path class="ko i" d="M13.52 21.4 L13.52 27.56"/><path class="ko i" d="M28.48 21.4 L28.48 27.56"/></g><path class="gap b" d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z"/><g data-part="mark"><path class="i" d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M4.28 24.04 V31.96 A4.4 4.4 0 0 0 8.68 36.36 H33.32 A4.4 4.4 0 0 0 37.72 31.96 V24.04 Z" fill="#F2453D" stroke="#F2453D"/><path d="M4.28 24.04 V18.76 A4.4 4.4 0 0 1 8.68 14.36 H33.32 A4.4 4.4 0 0 1 37.72 18.76 V24.04 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M4.28 24.04 V18.76 A4.4 4.4 0 0 1 8.68 14.36 H33.32 A4.4 4.4 0 0 1 37.72 18.76 V24.04 Z" fill="#F2453D" stroke="#F2453D"/><path d="M13.96 14.36 V9.96 A3.52 3.52 0 0 1 17.48 6.44 H24.52 A3.52 3.52 0 0 1 28.04 9.96 V14.36" fill="none" stroke="#F2453D"/><path d="M13.52 21.4 L13.52 27.56" fill="none" stroke="#fff"/><path d="M28.48 21.4 L28.48 27.56" fill="none" stroke="#fff"/></g><path d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z" fill="none" stroke="#FFC83D"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "slide", by: [0, -2], hold: 50, sfx: "rattle", part: "base"}, {verb: "pop", part: "mark", scale: 1.28, beats: 2, gap: 190, tone: "beat", delay: 150}],
};
