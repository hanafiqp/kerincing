// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "school-heart-simple",
  label: "School heart simple",
  group: "Building actions",
  story: "School bell rings, heart beats",
  color: "#FFB627",
  accent: "#FF5C93",
  body: "stone",
  size: 6,
  simple: "school-heart",
  line: `<g data-part="base"><path class="s n" d="M37.72 24.53 L37.72 24.04 L4.28 24.04 L4.28 37.24 L22.75 37.24 L23.06 36.37 L23.18 33.65 L23.63 31.87 L24.4 30.18 L24.92 29.41 L25.48 28.67 L26.81 27.38 L28.29 26.28 L29.1 25.86 L30.82 25.26 L32.57 24.91 L33.46 24.88 L35.19 24.99 L36.84 25.23 Z"/><path class="s n" d="M22.74 37.24 L11.32 37.24 L11.32 20.08 L21 12.6 L30.68 20.08 L30.68 24.98 L30.22 25.44 L29.06 25.88 L27.43 26.82 L25.59 28.53 L24.48 30.06 L23.67 31.77 L23.2 33.59 L23.09 34.83 L23.13 36.66 Z"/><path d="M21 12.6 V4.24 L27.16 6.44 L21 8.64"/><path d="M11.32 37.24 L11.32 20.08 L21 12.6 L30.68 20.08 L30.68 25.05 M11.32 24.04 L4.28 24.04 L4.28 37.24 L23 37.24 M37.72 24.79 L37.72 24.04 L30.68 24.04 M21 37.24 L21 30.2"/><circle class="pt" cx="21" cy="21.84" r="2.4"/></g><g data-part="mark"><path class="s ac" d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M11.32 24.04 H4.28 V37.24 H37.72 V24.04 H30.68"/><path class="gap b" d="M11.32 37.24 V20.08 L21 12.6 L30.68 20.08 V37.24"/><path class="b" d="M11.32 37.24 V20.08 L21 12.6 L30.68 20.08 V37.24"/><path class="i" d="M21 12.6 V4.24 L27.16 6.44 L21 8.64"/><path class="ko i" d="M21 37.24 V30.2"/><circle class="ko pt" cx="21" cy="21.84" r="2.4"/></g><path class="gap b" d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z"/><g data-part="mark"><path class="i" d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M11.32 24.04 H4.28 V37.24 H37.72 V24.04 H30.68" fill="#FFB627" stroke="#FFB627"/><path d="M11.32 37.24 V20.08 L21 12.6 L30.68 20.08 V37.24" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M11.32 37.24 V20.08 L21 12.6 L30.68 20.08 V37.24" fill="#FFB627" stroke="#FFB627"/><path d="M21 12.6 V4.24 L27.16 6.44 L21 8.64" fill="none" stroke="#FFB627"/><path d="M21 37.24 V30.2" fill="none" stroke="#fff"/><circle cx="21" cy="21.84" r="2.4" fill="#fff"/></g><path d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z" fill="none" stroke="#FF5C93"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 1.4, sfx: "bike-bell", part: "base"}, {verb: "pop", part: "mark", scale: 1.28, beats: 2, gap: 190, tone: "beat", delay: 150}],
};
