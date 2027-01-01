// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "link-search-simple",
  label: "Link search simple",
  group: "Find & link",
  story: "Links tug, lens looks round",
  color: "#34C98A",
  body: "metal",
  size: 0.6,
  simple: "link-search",
  line: `<g data-part="link2"><path class="liq" d="M17.48 23.6 L18.12 24.35 L18.84 25.02 L19.64 25.6 L20.72 26.19 L21.87 26.61 L22.84 26.82 L23.82 26.92 L25.05 26.88 M31.82 22.72 L34.64 19.9 L35.45 18.96 L35.98 18.13 L36.42 17.24 L36.75 16.3 L36.92 15.58 L37.05 14.59 L37.06 13.6 L36.95 12.62 L36.73 11.65 L36.4 10.72 L35.95 9.83 L35.41 9 L34.77 8.24 L34.04 7.57 L33.25 6.98 L32.16 6.38 L31.23 6.03 L30.27 5.79 L29.29 5.66 L28.3 5.65 L27.31 5.75 L26.34 5.97 L25.41 6.31 L24.74 6.63 L23.9 7.15 L22.94 7.94 L20.12 10.75"/></g><path class="liq" d="M24.52 19.2 a8.36 8.36 0 0 0 -12.58 -0.88 l-4.58 4.58 A8.36 8.36 0 0 0 19.24 34.69 l2.64 -2.64"/><g data-part="mark"><path class="liq" d="M40.1 34.5 A5.6 5.6 0 0 1 34.5 40.1 A5.6 5.6 0 0 1 28.9 34.5 A5.6 5.6 0 0 1 34.5 28.9 A5.6 5.6 0 0 1 40.1 34.5 Z"/><path class="liq" d="M38.8 38.8 L43.5 43.5"/></g>`,
  glyph: `<path class="gap b" d="M40.1 34.5 A5.6 5.6 0 0 1 34.5 40.1 A5.6 5.6 0 0 1 28.9 34.5 A5.6 5.6 0 0 1 34.5 28.9 A5.6 5.6 0 0 1 40.1 34.5 Z"/><path class="gap i" d="M38.8 38.8 L43.5 43.5"/><g data-part="link2"><path class="i o" d="M17.48 23.6 a8.36 8.36 0 0 0 12.58 0.88 l4.58 -4.58 A8.36 8.36 0 0 0 22.76 8.11 l-2.64 2.64"/></g><path class="i o" d="M24.52 19.2 a8.36 8.36 0 0 0 -12.58 -0.88 l-4.58 4.58 A8.36 8.36 0 0 0 19.24 34.69 l2.64 -2.64"/><g data-part="mark"><path class="i o" d="M40.1 34.5 A5.6 5.6 0 0 1 34.5 40.1 A5.6 5.6 0 0 1 28.9 34.5 A5.6 5.6 0 0 1 34.5 28.9 A5.6 5.6 0 0 1 40.1 34.5 Z"/><path class="i o" d="M38.8 38.8 L43.5 43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M40.1 34.5 A5.6 5.6 0 0 1 34.5 40.1 A5.6 5.6 0 0 1 28.9 34.5 A5.6 5.6 0 0 1 34.5 28.9 A5.6 5.6 0 0 1 40.1 34.5 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M38.8 38.8 L43.5 43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="link2"><path d="M17.48 23.6 a8.36 8.36 0 0 0 12.58 0.88 l4.58 -4.58 A8.36 8.36 0 0 0 22.76 8.11 l-2.64 2.64" fill="none" stroke="#34C98A" stroke-width="4.8"/></g><path d="M24.52 19.2 a8.36 8.36 0 0 0 -12.58 -0.88 l-4.58 4.58 A8.36 8.36 0 0 0 19.24 34.69 l2.64 -2.64" fill="none" stroke="#34C98A" stroke-width="4.8"/><g data-part="mark"><path d="M40.1 34.5 A5.6 5.6 0 0 1 34.5 40.1 A5.6 5.6 0 0 1 28.9 34.5 A5.6 5.6 0 0 1 34.5 28.9 A5.6 5.6 0 0 1 40.1 34.5 Z" fill="none" stroke="#34C98A" stroke-width="4.8"/><path d="M38.8 38.8 L43.5 43.5" fill="none" stroke="#34C98A" stroke-width="4.8"/></g></g></svg>`,
  parts: {link2: null, mark: null},
  motion: [{verb: "slide", by: [3, -3], hold: 50, sfx: "clink", part: "link2"}, {verb: "slide", part: "mark", by: [-7, -5], hold: 160, sfx: "look", delay: 150}],
};
