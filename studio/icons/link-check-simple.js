// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "link-check-simple",
  label: "Link check simple",
  group: "Basic tools",
  story: "Links tug, check lands",
  color: "#34C98A",
  body: "metal",
  size: 0.6,
  simple: "link-check",
  line: `<g data-part="link2"><path class="liq" d="M17.48 23.6 a8.36 8.36 0 0 0 12.58 0.88 l4.58 -4.58 A8.36 8.36 0 0 0 22.76 8.11 l-2.64 2.64"/></g><path class="liq" d="M24.52 19.2 a8.36 8.36 0 0 0 -12.58 -0.88 l-4.58 4.58 A8.36 8.36 0 0 0 19.24 34.69 l2.64 -2.64"/><g data-part="mark"><path class="liq" d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  glyph: `<g data-part="link2"><path class="i o" d="M17.48 23.6 a8.36 8.36 0 0 0 12.58 0.88 l4.58 -4.58 A8.36 8.36 0 0 0 22.76 8.11 l-2.64 2.64"/></g><path class="i o" d="M24.52 19.2 a8.36 8.36 0 0 0 -12.58 -0.88 l-4.58 4.58 A8.36 8.36 0 0 0 19.24 34.69 l2.64 -2.64"/><g data-part="mark"><path class="i o" d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="link2"><path d="M17.48 23.6 a8.36 8.36 0 0 0 12.58 0.88 l4.58 -4.58 A8.36 8.36 0 0 0 22.76 8.11 l-2.64 2.64" fill="none" stroke="#34C98A" stroke-width="4.8"/></g><path d="M24.52 19.2 a8.36 8.36 0 0 0 -12.58 -0.88 l-4.58 4.58 A8.36 8.36 0 0 0 19.24 34.69 l2.64 -2.64" fill="none" stroke="#34C98A" stroke-width="4.8"/><g data-part="mark"><path d="M29.5 37 L34.5 42 L43.5 31.5" fill="none" stroke="#34C98A" stroke-width="4.8"/></g></g></svg>`,
  parts: {link2: null, mark: null},
  motion: [{verb: "slide", by: [3, -3], hold: 50, sfx: "touch", part: "link2"}, {verb: "pop", part: "mark", scale: 1.35, sfx: "success", delay: 150}],
};
