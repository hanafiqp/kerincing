// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "tent-user-simple",
  label: "Tent user simple",
  group: "Stock & transport actions",
  story: "Gets pressed",
  color: "#3AA857",
  accent: "#FFC83D",
  body: "cloth",
  size: 1.8,
  simple: "tent-user",
  line: `<g data-part="base"><path class="s n" d="M30.27 23.54 L21 7.76 L4.72 35.48 L26.43 35.48 L26.62 35.06 L26.46 34.62 L26.21 33.22 L26.15 31.22 L26.39 29.67 L26.86 28.11 L27.33 27.11 L28.26 25.69 L29.04 24.86 L29.9 24.09 Z"/><path d="M30.21 23.45 L21 7.76 L4.72 35.48 L26.59 35.48"/><path d="M21 22.28 l-7.04 13.2"/><path d="M21 22.28 L26.05 31.74"/></g><g data-part="mark"><path class="s ac" d="M40.5 32 A4 4 0 0 1 36.5 36 A4 4 0 0 1 32.5 32 A4 4 0 0 1 36.5 28 A4 4 0 0 1 40.5 32 Z"/><path class="liq" d="M29 43.5 C29.6 40.4 32.6 39 36.5 39 S43.4 40.4 44 43.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M21 7.76 L4.72 35.48 h32.56 Z"/><path class="ko i" d="M21 22.28 l-7.04 13.2"/><path class="ko i" d="M21 22.28 l7.04 13.2"/></g><path class="gap b" d="M40.5 32 A4 4 0 0 1 36.5 36 A4 4 0 0 1 32.5 32 A4 4 0 0 1 36.5 28 A4 4 0 0 1 40.5 32 Z"/><path class="gap i" d="M29 43.5 C29.6 40.4 32.6 39 36.5 39 S43.4 40.4 44 43.5"/><g data-part="mark"><path class="i" d="M40.5 32 A4 4 0 0 1 36.5 36 A4 4 0 0 1 32.5 32 A4 4 0 0 1 36.5 28 A4 4 0 0 1 40.5 32 Z"/><path class="i" d="M29 43.5 C29.6 40.4 32.6 39 36.5 39 S43.4 40.4 44 43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M21 7.76 L4.72 35.48 h32.56 Z" fill="#3AA857" stroke="#3AA857"/><path d="M21 22.28 l-7.04 13.2" fill="none" stroke="#fff"/><path d="M21 22.28 l7.04 13.2" fill="none" stroke="#fff"/></g><path d="M40.5 32 A4 4 0 0 1 36.5 36 A4 4 0 0 1 32.5 32 A4 4 0 0 1 36.5 28 A4 4 0 0 1 40.5 32 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M29 43.5 C29.6 40.4 32.6 39 36.5 39 S43.4 40.4 44 43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M40.5 32 A4 4 0 0 1 36.5 36 A4 4 0 0 1 32.5 32 A4 4 0 0 1 36.5 28 A4 4 0 0 1 40.5 32 Z" fill="none" stroke="#FFC83D"/><path d="M29 43.5 C29.6 40.4 32.6 39 36.5 39 S43.4 40.4 44 43.5" fill="none" stroke="#FFC83D"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 1.6, sfx: "wind", part: "base"}],
};
