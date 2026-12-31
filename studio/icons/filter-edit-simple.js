// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "filter-edit-simple",
  label: "Filter edit simple",
  group: "Basic tools",
  story: "Funnel shakes, pencil scribbles",
  color: "#B565F2",
  accent: "#FF8F4A",
  body: "plastic",
  size: 0.8,
  simple: "filter-edit",
  line: `<g data-part="funnel"><path class="s n" d="M23.71 35.67 L17.04 31.96 L17.04 22.28 L4.72 7.32 L37.28 7.32 L24.96 22.28 L24.96 33.93 L24.86 34.5 L24.39 34.96 L23.93 35.6 Z"/><path d="M23.68 35.65 L17.04 31.96 L17.04 22.28 L4.72 7.32 L37.28 7.32 L24.96 22.28 L24.96 34.14"/></g><g data-part="mark"><path class="s ac" d="M39.5 28.8 L43.8 33.1 L33.6 43.3 L28.6 44 L29.3 39 Z"/></g>`,
  glyph: `<g data-part="funnel"><path class="b" d="M4.72 7.32 H37.28 L24.96 22.28 V36.36 L17.04 31.96 V22.28 Z"/></g><path class="gap b" d="M39.5 28.8 L43.8 33.1 L33.6 43.3 L28.6 44 L29.3 39 Z"/><g data-part="mark"><path class="i" d="M39.5 28.8 L43.8 33.1 L33.6 43.3 L28.6 44 L29.3 39 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="funnel"><path d="M4.72 7.32 H37.28 L24.96 22.28 V36.36 L17.04 31.96 V22.28 Z" fill="#B565F2" stroke="#B565F2"/></g><path d="M39.5 28.8 L43.8 33.1 L33.6 43.3 L28.6 44 L29.3 39 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M39.5 28.8 L43.8 33.1 L33.6 43.3 L28.6 44 L29.3 39 Z" fill="none" stroke="#FF8F4A"/></g></g></svg>`,
  parts: {funnel: null, mark: null},
  motion: [{verb: "ring", pivot: [21, 32.8], amp: 5, cycles: 3, tone: "none", sfx: "touch", style: "rattle", part: "funnel"}, {verb: "ring", part: "mark", pivot: [42.5, 30.5], style: "rattle", amp: 10, cycles: 4, tone: "none", sfx: "write", delay: 150}],
};
