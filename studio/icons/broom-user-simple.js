// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "broom-user-simple",
  label: "Broom user simple",
  group: "Laundry & cleaning actions",
  story: "Swings",
  color: "#F59F00",
  accent: "#20C997",
  body: "wood",
  size: 0.4,
  simple: "broom-user",
  line: `<g data-part="base"><path class="s" d="M13.57 17.98 C16.37 15.18 19.79 14.87 21.98 17.04 L25.71 20.78 C27.88 22.96 27.57 26.38 24.78 29.18 L18.24 39.45 L3.3 24.52 Z"/><path d="M35.66 7.09 L23.84 18.91 M13.57 17.98 L24.78 29.18 M19.18 23.57 L10.77 31.98"/></g><g data-part="mark"><path class="s ac" d="M29 43.5 C29.6 40.4 32.6 39 36.5 39 S43.4 40.4 44 43.5"/><path class="s ac" d="M40.5 32 A4 4 0 0 1 36.5 36 A4 4 0 0 1 32.5 32 A4 4 0 0 1 36.5 28 A4 4 0 0 1 40.5 32 Z"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M13.57 17.98 C16.37 15.18 19.79 14.87 21.98 17.04 L25.71 20.78 C27.88 22.96 27.57 26.38 24.78 29.18 L18.24 39.45 L3.3 24.52 Z"/><path class="i" d="M35.66 7.09 L23.84 18.91"/><path class="ko i" d="M13.57 17.98 L24.78 29.18"/><path class="ko i" d="M19.18 23.57 L10.77 31.98"/></g><g data-part="mark"><path class="b" d="M29 43.5 C29.6 40.4 32.6 39 36.5 39 S43.4 40.4 44 43.5 Z"/><path class="b" d="M40.5 32 A4 4 0 0 1 36.5 36 A4 4 0 0 1 32.5 32 A4 4 0 0 1 36.5 28 A4 4 0 0 1 40.5 32 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M13.57 17.98 C16.37 15.18 19.79 14.87 21.98 17.04 L25.71 20.78 C27.88 22.96 27.57 26.38 24.78 29.18 L18.24 39.45 L3.3 24.52 Z" fill="#F59F00" stroke="#F59F00"/><path d="M35.66 7.09 L23.84 18.91" fill="none" stroke="#F59F00"/><path d="M13.57 17.98 L24.78 29.18" fill="none" stroke="#fff"/><path d="M19.18 23.57 L10.77 31.98" fill="none" stroke="#fff"/></g><g data-part="mark"><path d="M29 43.5 C29.6 40.4 32.6 39 36.5 39 S43.4 40.4 44 43.5 Z" fill="#20C997" stroke="#20C997"/><path d="M40.5 32 A4 4 0 0 1 36.5 36 A4 4 0 0 1 32.5 32 A4 4 0 0 1 36.5 28 A4 4 0 0 1 40.5 32 Z" fill="#20C997" stroke="#20C997"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 42], amp: 8, cycles: 1, tone: "none", sfx: "swoosh", part: "base"}],
};
