// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "deploy-rocket-star-simple",
  label: "Deploy rocket star simple",
  group: "Tool actions",
  story: "Rocket lifts, star twirls",
  color: "#FF6B5B",
  accent: "#FFC83D",
  body: "metal",
  size: 4,
  simple: "deploy-rocket-star",
  line: `<g data-part="base"><path class="s n" d="M24.49 29.32 L13.52 29.32 L13.56 19.04 L13.84 16.65 L14.37 14.37 L14.83 13.06 L15.38 11.79 L16.04 10.56 L16.8 9.37 L17.68 8.24 L18.67 7.15 L19.78 6.11 L21 5.12 L22.22 6.11 L23.67 7.51 L24.62 8.61 L25.72 10.16 L26.41 11.37 L27.17 13.06 L27.76 14.82 L28.16 16.65 L28.36 18.07 L28.48 20.02 L28.48 27.85 L28.32 28.07 L27 28.34 L25.65 28.78 L25.57 28.9 L25.07 29.12 L24.99 29.25 Z"/><path d="M24.74 29.32 L13.52 29.32 L13.52 20.52 L13.56 19.04 L13.7 17.59 L13.88 16.42 L14.13 15.27 L14.44 14.15 L14.91 12.84 L15.48 11.58 L16.16 10.36 L16.94 9.18 L17.84 8.05 L18.85 6.97 L19.97 5.94 L21 5.12 L22.03 5.94 L23.15 6.97 L24.16 8.05 L25.06 9.18 L25.72 10.16 L26.41 11.37 L27 12.63 L27.49 13.93 L27.82 15.04 L28.08 16.19 L28.27 17.36 L28.42 18.8 L28.48 20.27 L28.48 27.85 M13.52 20.08 L5.16 27.56 L5.16 35.48 L13.52 29.32 M28.48 20.08 L32.38 23.57"/><circle class="pt" cx="21" cy="17.88" r="3"/><path d="M21 35.48 V38.56"/></g><g data-part="mark"><path class="s ac" d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M21 5.12 C26.28 9.08 28.48 14.36 28.48 20.52 V29.32 H13.52 V20.52 C13.52 14.36 15.72 9.08 21 5.12 Z"/><path class="i" d="M13.52 20.08 L5.16 27.56 V35.48 L13.52 29.32"/><path class="i" d="M28.48 20.08 L36.84 27.56 V35.48 L28.48 29.32"/><path class="i" d="M21 35.48 V38.56"/><circle class="ko pt" cx="21" cy="17.88" r="3"/></g><path class="gap b" d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z"/><g data-part="mark"><path class="i" d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M21 5.12 C26.28 9.08 28.48 14.36 28.48 20.52 V29.32 H13.52 V20.52 C13.52 14.36 15.72 9.08 21 5.12 Z" fill="#FF6B5B" stroke="#FF6B5B"/><path d="M13.52 20.08 L5.16 27.56 V35.48 L13.52 29.32" fill="none" stroke="#FF6B5B"/><path d="M28.48 20.08 L36.84 27.56 V35.48 L28.48 29.32" fill="none" stroke="#FF6B5B"/><path d="M21 35.48 V38.56" fill="none" stroke="#FF6B5B"/><circle cx="21" cy="17.88" r="3" fill="#fff"/></g><path d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z" fill="none" stroke="#FFC83D"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "slide", by: [0, -3], hold: 50, sfx: "jet", part: "base"}, {verb: "spin", part: "mark", pivot: [36.5, 36.5], turns: 1, duration: 700, sfx: "sparkle", delay: 150}],
};
