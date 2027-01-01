// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "deploy-rocket-heart-simple",
  label: "Deploy rocket heart simple",
  group: "Tool actions",
  story: "Rocket lifts, heart beats",
  color: "#FF6B5B",
  accent: "#FFC83D",
  body: "metal",
  size: 4,
  simple: "deploy-rocket-heart",
  line: `<g data-part="base"><path class="s n" d="M24.49 29.32 L13.52 29.32 L13.56 19.04 L13.84 16.65 L14.37 14.37 L14.83 13.06 L15.38 11.79 L16.04 10.56 L16.8 9.37 L17.68 8.24 L18.67 7.15 L19.78 6.11 L21 5.12 L22.22 6.11 L23.67 7.51 L24.62 8.61 L25.72 10.16 L26.41 11.37 L27.17 13.06 L27.76 14.82 L28.16 16.65 L28.46 19.53 L28.48 25.9 L28.26 26.3 L27.61 26.8 L27.39 26.86 L26.2 28 L25.98 28.08 L25.06 29.21 Z"/><path d="M24.74 29.32 L13.52 29.32 L13.55 19.28 L13.64 18.07 L13.8 16.89 L14.24 14.82 L14.66 13.49 L15.18 12.21 L15.81 10.96 L16.41 9.96 L17.23 8.8 L18 7.87 L19.03 6.8 L19.97 5.94 L21 5.12 L21.83 5.77 L22.79 6.62 L24 7.87 L25.2 9.37 L26.19 10.96 L27 12.63 L27.41 13.71 L27.82 15.04 L28.12 16.42 L28.33 17.83 L28.48 20.02 L28.48 26.14 M13.52 20.08 L5.16 27.56 L5.16 35.48 L13.52 29.32 M28.48 20.08 L33.68 24.73"/><circle class="pt" cx="21" cy="17.88" r="3"/><path d="M21 35.48 V38.56"/></g><g data-part="mark"><path class="s ac" d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M21 5.12 C26.28 9.08 28.48 14.36 28.48 20.52 V29.32 H13.52 V20.52 C13.52 14.36 15.72 9.08 21 5.12 Z"/><path class="i" d="M13.52 20.08 L5.16 27.56 V35.48 L13.52 29.32"/><path class="i" d="M28.48 20.08 L36.84 27.56 V35.48 L28.48 29.32"/><path class="i" d="M21 35.48 V38.56"/><circle class="ko pt" cx="21" cy="17.88" r="3"/></g><path class="gap b" d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z"/><g data-part="mark"><path class="i" d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M21 5.12 C26.28 9.08 28.48 14.36 28.48 20.52 V29.32 H13.52 V20.52 C13.52 14.36 15.72 9.08 21 5.12 Z" fill="#FF6B5B" stroke="#FF6B5B"/><path d="M13.52 20.08 L5.16 27.56 V35.48 L13.52 29.32" fill="none" stroke="#FF6B5B"/><path d="M28.48 20.08 L36.84 27.56 V35.48 L28.48 29.32" fill="none" stroke="#FF6B5B"/><path d="M21 35.48 V38.56" fill="none" stroke="#FF6B5B"/><circle cx="21" cy="17.88" r="3" fill="#fff"/></g><path d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z" fill="none" stroke="#FFC83D"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "slide", by: [0, -3], hold: 50, sfx: "jet", part: "base"}, {verb: "pop", part: "mark", scale: 1.28, beats: 2, gap: 190, tone: "beat", delay: 150}],
};
