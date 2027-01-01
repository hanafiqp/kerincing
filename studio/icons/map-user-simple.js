// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "map-user-simple",
  label: "Map user simple",
  group: "Places on the map",
  story: "Swings",
  color: "#F6A24A",
  accent: "#20C997",
  body: "paper",
  size: 1.1,
  simple: "map-user",
  line: `<g data-part="base"><path class="s n" d="M26.72 28.02 L26.72 10.84 L15.28 6.44 L5.16 10.84 L5.16 36.36 L15.28 31.96 L25.8 36.01 L26.7 35.71 L26.7 35.44 L26.35 34.01 L26.21 32.47 L26.12 32.12 L26.27 30.49 L26.69 28.84 Z"/><path class="s n" d="M26.72 28.02 L26.72 10.84 L36.84 6.44 L36.84 21.16 L36.31 21.65 L34.75 21.76 L33.23 22.14 L30.9 23.24 L29.71 24.2 L28.65 25.26 L27.74 26.42 L27.06 27.7 Z"/><path d="M26.72 10.84 L15.28 6.44 L5.16 10.84 L5.16 36.36 L15.28 31.96 L26.03 36.1 M15.28 6.44 L15.28 31.96"/><path d="M26.72 28.43 L26.72 10.84 L36.84 6.44 L36.84 21.55"/></g><g data-part="mark"><path class="s ac" d="M40.5 32 A4 4 0 0 1 36.5 36 A4 4 0 0 1 32.5 32 A4 4 0 0 1 36.5 28 A4 4 0 0 1 40.5 32 Z"/><path class="liq" d="M29 43.5 C29.6 40.4 32.6 39 36.5 39 S43.4 40.4 44 43.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M26.72 10.84 L15.28 6.44 L5.16 10.84 V36.36 L15.28 31.96 L26.72 36.36"/><path class="gap b" d="M26.72 10.84 L36.84 6.44 V31.96 L26.72 36.36 Z"/><path class="b" d="M26.72 10.84 L36.84 6.44 V31.96 L26.72 36.36 Z"/><path class="ko i" d="M15.28 6.44 V31.96"/></g><path class="gap b" d="M40.5 32 A4 4 0 0 1 36.5 36 A4 4 0 0 1 32.5 32 A4 4 0 0 1 36.5 28 A4 4 0 0 1 40.5 32 Z"/><path class="gap i" d="M29 43.5 C29.6 40.4 32.6 39 36.5 39 S43.4 40.4 44 43.5"/><g data-part="mark"><path class="i" d="M40.5 32 A4 4 0 0 1 36.5 36 A4 4 0 0 1 32.5 32 A4 4 0 0 1 36.5 28 A4 4 0 0 1 40.5 32 Z"/><path class="i" d="M29 43.5 C29.6 40.4 32.6 39 36.5 39 S43.4 40.4 44 43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M26.72 10.84 L15.28 6.44 L5.16 10.84 V36.36 L15.28 31.96 L26.72 36.36" fill="#F6A24A" stroke="#F6A24A"/><path d="M26.72 10.84 L36.84 6.44 V31.96 L26.72 36.36 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M26.72 10.84 L36.84 6.44 V31.96 L26.72 36.36 Z" fill="#F6A24A" stroke="#F6A24A"/><path d="M15.28 6.44 V31.96" fill="none" stroke="#fff"/></g><path d="M40.5 32 A4 4 0 0 1 36.5 36 A4 4 0 0 1 32.5 32 A4 4 0 0 1 36.5 28 A4 4 0 0 1 40.5 32 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M29 43.5 C29.6 40.4 32.6 39 36.5 39 S43.4 40.4 44 43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M40.5 32 A4 4 0 0 1 36.5 36 A4 4 0 0 1 32.5 32 A4 4 0 0 1 36.5 28 A4 4 0 0 1 40.5 32 Z" fill="none" stroke="#20C997"/><path d="M29 43.5 C29.6 40.4 32.6 39 36.5 39 S43.4 40.4 44 43.5" fill="none" stroke="#20C997"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 24], amp: 4, cycles: 1, tone: "none", sfx: "rustle", part: "base"}],
};
