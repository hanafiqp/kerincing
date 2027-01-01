// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "megaphone-edit-simple",
  label: "Megaphone edit simple",
  group: "Tool actions",
  story: "Crowd listens, pencil scribbles",
  color: "#FF5A5F",
  accent: "#5B7CFF",
  body: "plastic",
  size: 0.7,
  simple: "megaphone-edit",
  line: `<g data-part="base"><path class="s n" d="M27.16 31.88 L14.84 25.36 L8.19 25.34 L7.24 25.16 L6.33 24.81 L5.12 23.98 L4.19 22.86 L3.6 21.52 L3.42 20.57 L3.42 19.59 L3.76 18.17 L4.47 16.9 L5.5 15.87 L6.33 15.35 L7.24 15 L8.19 14.82 L14.84 14.8 L29.8 6.88 L29.8 29.3 L29.7 29.61 L28.85 30.54 L28.68 30.59 L28.43 30.93 L28.27 30.99 L28.11 31.23 L27.95 31.3 L27.5 31.89 Z"/><path d="M27.16 31.88 L14.84 25.36 L8.19 25.34 L7.45 25.22 L6.75 24.99 L6.08 24.67 L5.66 24.41 L5.27 24.11 L4.73 23.59 L4.15 22.79 L3.72 21.9 L3.52 21.19 L3.44 20.7 L3.41 19.71 L3.52 18.97 L3.64 18.5 L3.92 17.81 L4.15 17.37 L4.57 16.76 L4.9 16.39 L5.66 15.75 L6.29 15.37 L6.98 15.08 L7.94 14.85 L8.68 14.8 L14.84 14.8 L29.8 6.88 L29.8 29.3"/><path d="M9.56 25.36 L12.02 36.8 H19.68 L17.48 26.68"/><path d="M35.96 15.24 L36.55 16.05 L37.02 16.88 L37.38 17.72 L37.68 18.79 L37.79 19.65 L37.77 20.73 L37.58 21.8 L37.3 22.65"/></g><g data-part="mark"><path class="s ac" d="M39.5 28.8 L43.8 33.1 L33.6 43.3 L28.6 44 L29.3 39 Z"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M8.68 14.8 H14.84 L29.8 6.88 V33.28 L14.84 25.36 H8.68 A5.28 5.28 0 0 1 8.68 14.8 Z"/><path class="i" d="M9.56 25.36 L12.02 36.8 H19.68 L17.48 26.68"/><path class="i" d="M35.96 15.24 C38.42 18.32 38.42 21.84 35.96 24.92"/></g><path class="gap b" d="M39.5 28.8 L43.8 33.1 L33.6 43.3 L28.6 44 L29.3 39 Z"/><g data-part="mark"><path class="i" d="M39.5 28.8 L43.8 33.1 L33.6 43.3 L28.6 44 L29.3 39 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M8.68 14.8 H14.84 L29.8 6.88 V33.28 L14.84 25.36 H8.68 A5.28 5.28 0 0 1 8.68 14.8 Z" fill="#FF5A5F" stroke="#FF5A5F"/><path d="M9.56 25.36 L12.02 36.8 H19.68 L17.48 26.68" fill="none" stroke="#FF5A5F"/><path d="M35.96 15.24 C38.42 18.32 38.42 21.84 35.96 24.92" fill="none" stroke="#FF5A5F"/></g><path d="M39.5 28.8 L43.8 33.1 L33.6 43.3 L28.6 44 L29.3 39 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M39.5 28.8 L43.8 33.1 L33.6 43.3 L28.6 44 L29.3 39 Z" fill="none" stroke="#5B7CFF"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 42], amp: 6, cycles: 1, tone: "none", sfx: "brass", part: "base"}, {verb: "ring", part: "mark", pivot: [42.5, 30.5], style: "rattle", amp: 10, cycles: 4, tone: "none", sfx: "write", delay: 150}],
};
