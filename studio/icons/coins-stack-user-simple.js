// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "coins-stack-user-simple",
  label: "Coins stack user simple",
  group: "Money states",
  story: "Slides out and back",
  color: "#FFBE2E",
  accent: "#20C997",
  body: "metal",
  size: 0.2,
  simple: "coins-stack-user",
  line: `<path class="s n" d="M20.74 10.33 A9.5 9.5 0 1 1 32.16 23.11 A17 17 0 0 0 20.74 10.33 Z"/><g data-part="base"><path class="s" d="M26.5 26.5 A11 11 0 0 1 15.5 37.5 A11 11 0 0 1 4.5 26.5 A11 11 0 0 1 15.5 15.5 A11 11 0 0 1 26.5 26.5 Z"/><path d="M20.74 10.33 L21.17 9.43 L21.69 8.59 L22.3 7.8 L23.17 6.91 L24.15 6.14 L25 5.63 L25.9 5.2 L27.08 4.8 L28.05 4.6 L29.29 4.49 L30.28 4.52 L31.27 4.65 L32.24 4.89 L33.4 5.32 L34.5 5.91 L35.32 6.47 L36.25 7.3 L36.91 8.04 L37.49 8.84 L37.99 9.71 L38.39 10.62 L38.75 11.81 L38.96 13.03 L39.01 14.03 L38.92 15.27 L38.74 16.25 L38.36 17.43 L37.95 18.34 L37.31 19.4 L36.7 20.19 L35.83 21.08 L35.05 21.7"/></g><g data-part="mark"><path class="s ac" d="M40.5 32 A4 4 0 0 1 36.5 36 A4 4 0 0 1 32.5 32 A4 4 0 0 1 36.5 28 A4 4 0 0 1 40.5 32 Z"/><path class="liq" d="M29 43.5 C29.6 40.4 32.6 39 36.5 39 S43.4 40.4 44 43.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M26.5 26.5 A11 11 0 0 1 15.5 37.5 A11 11 0 0 1 4.5 26.5 A11 11 0 0 1 15.5 15.5 A11 11 0 0 1 26.5 26.5 Z"/><path class="b" d="M20.74 10.33 A9.5 9.5 0 1 1 32.16 23.11 A17 17 0 0 0 20.74 10.33 Z"/><path class="ko i" d="M20.74 10.33 A9.5 9.5 0 1 1 32.16 23.11"/></g><path class="gap b" d="M40.5 32 A4 4 0 0 1 36.5 36 A4 4 0 0 1 32.5 32 A4 4 0 0 1 36.5 28 A4 4 0 0 1 40.5 32 Z"/><path class="gap i" d="M29 43.5 C29.6 40.4 32.6 39 36.5 39 S43.4 40.4 44 43.5"/><g data-part="mark"><path class="i" d="M40.5 32 A4 4 0 0 1 36.5 36 A4 4 0 0 1 32.5 32 A4 4 0 0 1 36.5 28 A4 4 0 0 1 40.5 32 Z"/><path class="i" d="M29 43.5 C29.6 40.4 32.6 39 36.5 39 S43.4 40.4 44 43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M26.5 26.5 A11 11 0 0 1 15.5 37.5 A11 11 0 0 1 4.5 26.5 A11 11 0 0 1 15.5 15.5 A11 11 0 0 1 26.5 26.5 Z" fill="#FFBE2E" stroke="#FFBE2E"/><path d="M20.74 10.33 A9.5 9.5 0 1 1 32.16 23.11 A17 17 0 0 0 20.74 10.33 Z" fill="#FFBE2E" stroke="#FFBE2E"/><path d="M20.74 10.33 A9.5 9.5 0 1 1 32.16 23.11" fill="none" stroke="#fff"/></g><path d="M40.5 32 A4 4 0 0 1 36.5 36 A4 4 0 0 1 32.5 32 A4 4 0 0 1 36.5 28 A4 4 0 0 1 40.5 32 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M29 43.5 C29.6 40.4 32.6 39 36.5 39 S43.4 40.4 44 43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M40.5 32 A4 4 0 0 1 36.5 36 A4 4 0 0 1 32.5 32 A4 4 0 0 1 36.5 28 A4 4 0 0 1 40.5 32 Z" fill="none" stroke="#20C997"/><path d="M29 43.5 C29.6 40.4 32.6 39 36.5 39 S43.4 40.4 44 43.5" fill="none" stroke="#20C997"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "slide", by: [0, -2], hold: 50, sfx: "coin", part: "base"}],
};
