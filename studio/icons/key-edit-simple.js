// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "key-edit-simple",
  label: "Key edit simple",
  group: "Locks & keys",
  story: "Key jingles, pencil scribbles",
  color: "#F97316",
  accent: "#5B7CFF",
  body: "metal",
  size: 0.4,
  simple: "key-edit",
  line: `<g data-part="mark"><path class="s ac" d="M39.5 28.8 L43.8 33.1 L33.6 43.3 L28.6 44 L29.3 39 Z"/></g><g data-part="base"><path d="M21.44 28.88 A8.36 8.36 0 0 1 13.08 37.24 A8.36 8.36 0 0 1 4.72 28.88 A8.36 8.36 0 0 1 13.08 20.52 A8.36 8.36 0 0 1 21.44 28.88 Z"/><path d="M19.24 22.98 L36.84 5.56 M29.36 13.04 L35.08 18.76"/></g>`,
  glyph: `<g data-part="mark"><path class="b" d="M39.5 28.8 L43.8 33.1 L33.6 43.3 L28.6 44 L29.3 39 Z"/></g><g data-part="base"><path class="i" d="M21.44 28.88 A8.36 8.36 0 0 1 13.08 37.24 A8.36 8.36 0 0 1 4.72 28.88 A8.36 8.36 0 0 1 13.08 20.52 A8.36 8.36 0 0 1 21.44 28.88 Z"/><path class="i" d="M19.24 22.98 L36.84 5.56"/><path class="i" d="M29.36 13.04 L35.08 18.76"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="mark"><path d="M39.5 28.8 L43.8 33.1 L33.6 43.3 L28.6 44 L29.3 39 Z" fill="#5B7CFF" stroke="#5B7CFF"/></g><g data-part="base"><path d="M21.44 28.88 A8.36 8.36 0 0 1 13.08 37.24 A8.36 8.36 0 0 1 4.72 28.88 A8.36 8.36 0 0 1 13.08 20.52 A8.36 8.36 0 0 1 21.44 28.88 Z" fill="none" stroke="#F97316"/><path d="M19.24 22.98 L36.84 5.56" fill="none" stroke="#F97316"/><path d="M29.36 13.04 L35.08 18.76" fill="none" stroke="#F97316"/></g></g></svg>`,
  parts: {mark: null, base: null},
  motion: [{verb: "ring", pivot: [10, 24], amp: 8, cycles: 1, tone: "none", sfx: "jingle", part: "base"}, {verb: "ring", part: "mark", pivot: [42.5, 30.5], style: "rattle", amp: 10, cycles: 4, tone: "none", sfx: "write", delay: 150}],
};
