// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "link-edit-simple",
  label: "Link edit simple",
  group: "Find & link",
  story: "Links tug, pencil scribbles",
  color: "#34C98A",
  accent: "#FF8F4A",
  body: "metal",
  size: 0.6,
  simple: "link-edit",
  line: `<g data-part="mark"><path class="s ac" d="M39.5 28.8 L43.8 33.1 L33.6 43.3 L28.6 44 L29.3 39 Z"/></g><g data-part="link2"><path d="M17.48 23.6 a8.36 8.36 0 0 0 12.58 0.88 l4.58 -4.58 A8.36 8.36 0 0 0 22.76 8.11 l-2.64 2.64"/></g><path d="M24.52 19.2 a8.36 8.36 0 0 0 -12.58 -0.88 l-4.58 4.58 A8.36 8.36 0 0 0 19.24 34.69 l2.64 -2.64"/>`,
  glyph: `<g data-part="mark"><path class="b" d="M39.5 28.8 L43.8 33.1 L33.6 43.3 L28.6 44 L29.3 39 Z"/></g><g data-part="link2"><path class="i" d="M17.48 23.6 a8.36 8.36 0 0 0 12.58 0.88 l4.58 -4.58 A8.36 8.36 0 0 0 22.76 8.11 l-2.64 2.64"/></g><path class="i" d="M24.52 19.2 a8.36 8.36 0 0 0 -12.58 -0.88 l-4.58 4.58 A8.36 8.36 0 0 0 19.24 34.69 l2.64 -2.64"/>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="mark"><path d="M39.5 28.8 L43.8 33.1 L33.6 43.3 L28.6 44 L29.3 39 Z" fill="#FF8F4A" stroke="#FF8F4A"/></g><g data-part="link2"><path d="M17.48 23.6 a8.36 8.36 0 0 0 12.58 0.88 l4.58 -4.58 A8.36 8.36 0 0 0 22.76 8.11 l-2.64 2.64" fill="none" stroke="#34C98A"/></g><path d="M24.52 19.2 a8.36 8.36 0 0 0 -12.58 -0.88 l-4.58 4.58 A8.36 8.36 0 0 0 19.24 34.69 l2.64 -2.64" fill="none" stroke="#34C98A"/></g></svg>`,
  parts: {mark: null, link2: null},
  motion: [{verb: "slide", by: [3, -3], hold: 50, sfx: "clink", part: "link2"}, {verb: "ring", part: "mark", pivot: [42.5, 30.5], style: "rattle", amp: 10, cycles: 4, tone: "none", sfx: "write", delay: 150}],
};
