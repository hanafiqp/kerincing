// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "receipt-user-simple",
  label: "Receipt user simple",
  group: "Card & cash",
  story: "Slides out and back",
  color: "#14B8A6",
  accent: "#FFC83D",
  body: "paper",
  size: 0.3,
  simple: "receipt-user",
  line: `<g data-part="base"><path class="s n" d="M28.39 24.92 L8.68 24.92 L8.68 5.56 L12.82 8.64 L16.87 5.56 L21.01 8.64 L25.15 5.56 L29.2 8.64 L33.32 5.56 L33.32 21.94 L33.16 22.26 L32.49 22.44 L32.3 22.61 L31.64 22.83 L31.47 23.01 L31.05 23.18 L30.88 23.37 L30.47 23.56 L30.31 23.75 L29.92 23.96 L29.58 24.28 L29.13 24.8 Z"/><path class="s n" d="M28.39 24.92 L8.68 24.92 L8.68 37.24 L12.82 34.16 L16.87 37.24 L21.01 34.16 L24.77 36.96 L25.92 36.4 L26.8 35.55 L26.62 35.14 L26.28 33.83 L26.12 32.43 L26.15 30.96 L26.32 29.98 L26.94 28.01 L27.39 27.04 L27.94 26.1 L28.29 25.67 Z"/><path d="M8.68 24.92 L8.68 5.56 L12.82 8.64 L16.87 5.56 L21.01 8.64 L25.15 5.56 L29.2 8.64 L33.32 5.56 L33.32 21.94 M15.72 17.88 L26.28 17.88"/><path d="M8.68 24.92 L8.68 37.24 L12.82 34.16 L16.87 37.24 L21.01 34.16 L24.95 37.09 M15.72 25.36 L22.76 25.36"/></g><g data-part="mark"><path class="s ac" d="M40.5 32 A4 4 0 0 1 36.5 36 A4 4 0 0 1 32.5 32 A4 4 0 0 1 36.5 28 A4 4 0 0 1 40.5 32 Z"/><path class="liq" d="M29 43.5 C29.6 40.4 32.6 39 36.5 39 S43.4 40.4 44 43.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M8.68 24.92 V5.56 l4.14 3.08 l4.05 -3.08 l4.14 3.08 l4.14 -3.08 l4.05 3.08 L33.32 5.56 v19.36"/><path class="b" d="M8.68 24.92 v12.32 l4.14 -3.08 l4.05 3.08 l4.14 -3.08 l4.14 3.08 l4.05 -3.08 L33.32 37.24 V24.92"/><path class="ko i" d="M15.72 17.88 h10.56"/><path class="ko i" d="M15.72 25.36 h7.04"/></g><path class="gap b" d="M40.5 32 A4 4 0 0 1 36.5 36 A4 4 0 0 1 32.5 32 A4 4 0 0 1 36.5 28 A4 4 0 0 1 40.5 32 Z"/><path class="gap i" d="M29 43.5 C29.6 40.4 32.6 39 36.5 39 S43.4 40.4 44 43.5"/><g data-part="mark"><path class="i" d="M40.5 32 A4 4 0 0 1 36.5 36 A4 4 0 0 1 32.5 32 A4 4 0 0 1 36.5 28 A4 4 0 0 1 40.5 32 Z"/><path class="i" d="M29 43.5 C29.6 40.4 32.6 39 36.5 39 S43.4 40.4 44 43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M8.68 24.92 V5.56 l4.14 3.08 l4.05 -3.08 l4.14 3.08 l4.14 -3.08 l4.05 3.08 L33.32 5.56 v19.36" fill="#14B8A6" stroke="#14B8A6"/><path d="M8.68 24.92 v12.32 l4.14 -3.08 l4.05 3.08 l4.14 -3.08 l4.14 3.08 l4.05 -3.08 L33.32 37.24 V24.92" fill="#14B8A6" stroke="#14B8A6"/><path d="M15.72 17.88 h10.56" fill="none" stroke="#fff"/><path d="M15.72 25.36 h7.04" fill="none" stroke="#fff"/></g><path d="M40.5 32 A4 4 0 0 1 36.5 36 A4 4 0 0 1 32.5 32 A4 4 0 0 1 36.5 28 A4 4 0 0 1 40.5 32 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M29 43.5 C29.6 40.4 32.6 39 36.5 39 S43.4 40.4 44 43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M40.5 32 A4 4 0 0 1 36.5 36 A4 4 0 0 1 32.5 32 A4 4 0 0 1 36.5 28 A4 4 0 0 1 40.5 32 Z" fill="none" stroke="#FFC83D"/><path d="M29 43.5 C29.6 40.4 32.6 39 36.5 39 S43.4 40.4 44 43.5" fill="none" stroke="#FFC83D"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "slide", by: [0, 2.4], hold: 50, sfx: "rustle", part: "base"}],
};
