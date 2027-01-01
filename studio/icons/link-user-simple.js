// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "link-user-simple",
  label: "Link user simple",
  group: "Find & link",
  story: "Slides out and back",
  color: "#34C98A",
  body: "metal",
  size: 0.6,
  simple: "link-user",
  line: `<g data-part="link2"><path class="liq" d="M17.48 23.6 L17.95 24.17 L18.47 24.7 L19.03 25.17 L19.64 25.6 L20.72 26.19 L21.4 26.46 L22.11 26.67 L22.84 26.82 L23.57 26.9 L24.31 26.92 L25.05 26.88 L25.78 26.77 L26.49 26.59 L27.19 26.35 L27.87 26.05 M32 22.54 L34.81 19.72 L35.59 18.76 L35.98 18.13 L36.42 17.24 L36.75 16.3 L36.92 15.58 L37.05 14.59 L37.04 13.35 L36.91 12.37 L36.66 11.41 L36.29 10.49 L35.83 9.62 L35.26 8.8 L34.59 8.06 L33.85 7.41 L33.03 6.85 L32.16 6.38 L31.23 6.03 L30.03 5.74 L29.04 5.64 L28.05 5.66 L27.07 5.8 L26.11 6.05 L25.41 6.31 L24.74 6.63 L23.9 7.15 L22.94 7.94 L20.12 10.75"/></g><path class="liq" d="M24.52 19.2 a8.36 8.36 0 0 0 -12.58 -0.88 l-4.58 4.58 A8.36 8.36 0 0 0 19.24 34.69 l2.64 -2.64"/><g data-part="mark"><path class="liq" d="M40.5 32 A4 4 0 0 1 36.5 36 A4 4 0 0 1 32.5 32 A4 4 0 0 1 36.5 28 A4 4 0 0 1 40.5 32 Z"/><path class="liq" d="M29 43.5 C29.6 40.4 32.6 39 36.5 39 S43.4 40.4 44 43.5"/></g>`,
  glyph: `<path class="gap b" d="M40.5 32 A4 4 0 0 1 36.5 36 A4 4 0 0 1 32.5 32 A4 4 0 0 1 36.5 28 A4 4 0 0 1 40.5 32 Z"/><path class="gap i" d="M29 43.5 C29.6 40.4 32.6 39 36.5 39 S43.4 40.4 44 43.5"/><g data-part="link2"><path class="i o" d="M17.48 23.6 a8.36 8.36 0 0 0 12.58 0.88 l4.58 -4.58 A8.36 8.36 0 0 0 22.76 8.11 l-2.64 2.64"/></g><path class="i o" d="M24.52 19.2 a8.36 8.36 0 0 0 -12.58 -0.88 l-4.58 4.58 A8.36 8.36 0 0 0 19.24 34.69 l2.64 -2.64"/><g data-part="mark"><path class="i o" d="M40.5 32 A4 4 0 0 1 36.5 36 A4 4 0 0 1 32.5 32 A4 4 0 0 1 36.5 28 A4 4 0 0 1 40.5 32 Z"/><path class="i o" d="M29 43.5 C29.6 40.4 32.6 39 36.5 39 S43.4 40.4 44 43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M40.5 32 A4 4 0 0 1 36.5 36 A4 4 0 0 1 32.5 32 A4 4 0 0 1 36.5 28 A4 4 0 0 1 40.5 32 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M29 43.5 C29.6 40.4 32.6 39 36.5 39 S43.4 40.4 44 43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="link2"><path d="M17.48 23.6 a8.36 8.36 0 0 0 12.58 0.88 l4.58 -4.58 A8.36 8.36 0 0 0 22.76 8.11 l-2.64 2.64" fill="none" stroke="#34C98A" stroke-width="4.8"/></g><path d="M24.52 19.2 a8.36 8.36 0 0 0 -12.58 -0.88 l-4.58 4.58 A8.36 8.36 0 0 0 19.24 34.69 l2.64 -2.64" fill="none" stroke="#34C98A" stroke-width="4.8"/><g data-part="mark"><path d="M40.5 32 A4 4 0 0 1 36.5 36 A4 4 0 0 1 32.5 32 A4 4 0 0 1 36.5 28 A4 4 0 0 1 40.5 32 Z" fill="none" stroke="#34C98A" stroke-width="4.8"/><path d="M29 43.5 C29.6 40.4 32.6 39 36.5 39 S43.4 40.4 44 43.5" fill="none" stroke="#34C98A" stroke-width="4.8"/></g></g></svg>`,
  parts: {link2: null, mark: null},
  motion: [{verb: "slide", by: [3, -3], hold: 50, sfx: "clink", part: "link2"}],
};
