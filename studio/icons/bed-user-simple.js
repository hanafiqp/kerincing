// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "bed-user-simple",
  label: "Bed user simple",
  group: "Stays",
  story: "Gets pressed",
  color: "#D6336C",
  accent: "#20C997",
  body: "wood",
  size: 2,
  simple: "bed-user",
  line: `<g data-part="base"><path class="s n" d="M26.3 29.76 L18.36 29.76 L18.36 20.52 L32.5 20.54 L33.96 20.86 L35.28 21.55 L34.24 21.93 L33.2 22.15 L31.73 22.8 L30.37 23.61 L29.57 24.28 L28.49 25.39 L27.37 27.07 L26.76 28.41 L26.48 29.34 Z"/><path class="s" d="M14.31 21.84 A2.99 2.99 0 0 1 11.32 24.83 A2.99 2.99 0 0 1 8.33 21.84 A2.99 2.99 0 0 1 11.32 18.85 A2.99 2.99 0 0 1 14.31 21.84 Z"/><path d="M4.28 9.96 L4.28 34.6 M4.28 29.76 L26.24 29.76"/><path d="M18.36 29.76 L18.36 20.52 L32.25 20.53 L32.99 20.61 L33.72 20.78 L34.42 21.06 L35.28 21.55"/></g><g data-part="mark"><path class="s ac" d="M40.5 32 A4 4 0 0 1 36.5 36 A4 4 0 0 1 32.5 32 A4 4 0 0 1 36.5 28 A4 4 0 0 1 40.5 32 Z"/><path class="liq" d="M29 43.5 C29.6 40.4 32.6 39 36.5 39 S43.4 40.4 44 43.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M18.36 29.76 V20.52 h13.64 a5.72 5.72 0 0 1 5.72 5.72 v3.52"/><path class="b" d="M14.31 21.84 A2.99 2.99 0 0 1 11.32 24.83 A2.99 2.99 0 0 1 8.33 21.84 A2.99 2.99 0 0 1 11.32 18.85 A2.99 2.99 0 0 1 14.31 21.84 Z"/><path class="i" d="M4.28 9.96 v24.64"/><path class="i" d="M4.28 29.76 h33.44"/><path class="i" d="M37.72 26.68 L37.72 34.6"/></g><path class="gap b" d="M40.5 32 A4 4 0 0 1 36.5 36 A4 4 0 0 1 32.5 32 A4 4 0 0 1 36.5 28 A4 4 0 0 1 40.5 32 Z"/><path class="gap i" d="M29 43.5 C29.6 40.4 32.6 39 36.5 39 S43.4 40.4 44 43.5"/><g data-part="mark"><path class="i" d="M40.5 32 A4 4 0 0 1 36.5 36 A4 4 0 0 1 32.5 32 A4 4 0 0 1 36.5 28 A4 4 0 0 1 40.5 32 Z"/><path class="i" d="M29 43.5 C29.6 40.4 32.6 39 36.5 39 S43.4 40.4 44 43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M18.36 29.76 V20.52 h13.64 a5.72 5.72 0 0 1 5.72 5.72 v3.52" fill="#D6336C" stroke="#D6336C"/><path d="M14.31 21.84 A2.99 2.99 0 0 1 11.32 24.83 A2.99 2.99 0 0 1 8.33 21.84 A2.99 2.99 0 0 1 11.32 18.85 A2.99 2.99 0 0 1 14.31 21.84 Z" fill="#D6336C" stroke="#D6336C"/><path d="M4.28 9.96 v24.64" fill="none" stroke="#D6336C"/><path d="M4.28 29.76 h33.44" fill="none" stroke="#D6336C"/><path d="M37.72 26.68 L37.72 34.6" fill="none" stroke="#D6336C"/></g><path d="M40.5 32 A4 4 0 0 1 36.5 36 A4 4 0 0 1 32.5 32 A4 4 0 0 1 36.5 28 A4 4 0 0 1 40.5 32 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M29 43.5 C29.6 40.4 32.6 39 36.5 39 S43.4 40.4 44 43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M40.5 32 A4 4 0 0 1 36.5 36 A4 4 0 0 1 32.5 32 A4 4 0 0 1 36.5 28 A4 4 0 0 1 40.5 32 Z" fill="none" stroke="#20C997"/><path d="M29 43.5 C29.6 40.4 32.6 39 36.5 39 S43.4 40.4 44 43.5" fill="none" stroke="#20C997"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 2, sfx: "boing", part: "base"}],
};
